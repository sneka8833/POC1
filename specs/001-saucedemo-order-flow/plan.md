# Implementation Plan: SauceDemo End-to-End QA Framework

**Branch**: `001-saucedemo-order-flow` | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

**Input**: Build a modular Playwright, TypeScript, and Node.js end-to-end testing
framework for the SauceDemo order journey. GitHub Copilot is an authoring aid, not a
runtime dependency. This plan defines the approach only; it does not create automation
scripts.

## Summary

Establish a maintainable browser automation project that maps the SauceDemo requirements
to positive, negative, and boundary scenarios. Use Playwright Test with TypeScript and
Node.js LTS, separate page objects from scenario assertions, isolate test state and
synthetic data, and exercise the primary journey on desktop Chromium, Firefox, and
WebKit. Record machine-readable results and publish HTML reports and failure evidence.
Use requirement-to-test traceability to support defect retesting, regression selection,
and future requirement changes.

## Technical Context

**Language/Version**: TypeScript on a pinned, supported Node.js LTS release; lock exact
runtime and package versions during project setup.

**Primary Dependencies**: `@playwright/test`, TypeScript, Node.js, npm, GitHub Actions.
GitHub Copilot is used for development assistance only.

**Storage**: No application database. Keep non-secret test data in reviewed fixtures,
credentials in environment variables or GitHub Actions secrets, and per-run result
files and evidence in ignored output folders or CI artifacts.

**Testing**: Playwright Test end-to-end scenarios, TypeScript type-checking, and a
three-browser desktop matrix.

**Target Platform**: Local developer machines and GitHub Actions on a supported Linux
runner, using Playwright-managed Chromium, Firefox, and WebKit browsers.

**Project Type**: Internal Node.js browser-test suite; it exposes no product API.

**Performance Goals**: No application performance service-level target is specified.
Measure suite duration for operational awareness, but gate release on functional
results and reliability rather than an invented application latency threshold.

**Constraints**: Public demo availability and behavior can change independently of the
test project. Use only synthetic checkout values and demo accounts; never perform a
real payment. Desktop Chromium, Firefox, and WebKit are in scope; mobile viewports are
out of scope. Do not retain secrets in reports or failure evidence.

**Scale/Scope**: One SauceDemo application, three desktop browser engines, and the
specified login, product sorting, cart, checkout, order confirmation, validation, and
regression workflows.

## Constitution Check

**Pre-design gate: PASS**

- **Requirement traceability**: Map every test scenario to spec acceptance scenarios
  and FR identifiers. Record uncovered requirements before implementation is complete.
- **Specification-driven development**: Implement only behavior in the approved spec;
  clarify changes before updating automation.
- **Test data management**: Use synthetic data, isolated test contexts, explicit
  setup, and no committed credentials or production data.
- **Page Object Model**: Keep page-specific locators and user actions in page objects;
  keep scenario assertions in tests.
- **Reusable automation**: Share only stable fixtures and helpers; avoid abstractions
  that hide scenario intent.
- **Positive and negative coverage**: Cover successful purchase, locked and invalid
  sign-in, missing checkout information, and relevant boundaries.
- **Execution and reporting**: Produce clear pass/fail/skip and retry outcomes; track
  flaky results rather than ignoring them.
- **Failure evidence**: Capture screenshots and traces for failures, associate evidence
  with the test run, and exclude sensitive values.
- **Defects and retesting**: Log reproducible failures with requirement, test, browser,
  environment, and run evidence; verify fixes and run impacted regression tests.
- **Changes and regression**: Assess requirement changes against linked scenarios,
  data, page objects, and browser coverage; update specifications and tests together.
- **Technology and quality gates**: Use Playwright with TypeScript and Node.js, run
  locally and in CI, and review shared-fixture and configuration changes.

No constitution conflicts or exceptions are identified.

## Project Structure

### Documentation (this feature)

```text
specs/001-saucedemo-order-flow/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── checklists/requirements.md
```

### Source Code (planned; not created in this phase)

```text
package.json
package-lock.json
tsconfig.json
playwright.config.ts
.github/
└── workflows/
    └── e2e.yml
src/
├── pages/
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   ├── CheckoutInformationPage.ts
│   ├── CheckoutOverviewPage.ts
│   └── OrderConfirmationPage.ts
├── fixtures/
│   └── test.ts
└── support/
    └── environment.ts
tests/
├── e2e/
│   ├── order-flow.spec.ts
│   ├── catalog-cart.spec.ts
│   └── validation.spec.ts
├── data/
│   ├── accounts.ts
│   └── checkout-data.ts
└── traceability.md
test-results/       # local run output; ignored by version control
playwright-report/  # generated HTML report; ignored by version control
```

**Structure Decision**: Use a single internal automation project. Organize page
objects, fixtures, test data, and behavior-focused specs by responsibility. Do not add a
contracts directory because the test suite exposes no external interface. Keep generated
reports and traces outside source-controlled files; CI publishes them as named workflow
artifacts.

## Implementation Approach

### 1. Project Setup and Configuration

- Initialize a Node.js project using npm and commit the lockfile for reproducible
  installs.
- Add TypeScript and Playwright Test as development dependencies. Pin a supported
  Node.js LTS version and document the required runtime.
- Configure strict TypeScript checking, a single Playwright configuration, base URL,
  test and output folders, and explicit local and CI run modes.
- Define separate Chromium, Firefox, and WebKit desktop projects. Use the same
  acceptance scenarios across projects unless the specification explicitly excludes a
  case.
- Keep project setup separate from application code; this repository contains the
  automation suite, not a copy or modification of SauceDemo.

### 2. Framework Architecture and Page Objects

- Model the main screens as page objects: login, inventory, cart, checkout information,
  checkout overview, and order confirmation.
- Each page object owns its page-specific locators and meaningful user actions.
  Prefer accessible names and stable user-facing selectors; avoid brittle styling
  selectors and arbitrary sleep-based synchronization.
- Keep test assertions in the scenario specs so failures identify the expected behavior
  and requirement, rather than burying assertions in navigation helpers.
- Use a small shared test fixture to provide typed page objects and common setup. Keep
  one test's browser context and mutable application state isolated from other tests.
- Use reusable utilities only for repeated, stable operations such as building a
  traceable test title or validating a shared result shape.

### 3. Test Data and Fixtures

- Separate demo-account profiles from checkout values. Store no live or real customer
  information.
- Read account credentials from developer environment variables locally and approved
  GitHub Actions secrets in CI. Validate required variables before login and fail with
  a clear message that does not print their values.
- Keep non-secret checkout data as deterministic, synthetic fixtures. Use distinct
  product selections for cart reconciliation and clean browser contexts for each test.
- Avoid shared mutable records and order-dependent execution. Any state reset must be
  explicit and verified before a scenario begins.

### 4. Scenario Coverage

- **Positive**: sign in as the standard demo account; verify the inventory; exercise
  all four existing name/price sort orders; demonstrate the new customer-rating descending sort in a separate local demo application; add one and two products; compare cart lines; enter
  checkout information; compare the overview; finish and verify confirmation.
- **Negative**: reject the locked-out account and a mismatched password; submit checkout
  with required fields missing individually and together; verify visible errors and
  that the journey does not advance.
- **Boundary**: verify minimum/maximum displayed prices, equal-price sort ties without
  imposing an unspecified tie order, one-product and two-product carts, and required
  field precedence.
- Give each scenario a stable ID/title and include the applicable FR identifiers in
  the test title or traceability map. Keep browser coverage explicit in configuration
  and reports.

### Requirement-to-Test Allocation

| Requirement | Planned scenario coverage |
|---|---|
| FR-001–FR-002 | Valid login, locked-account rejection, and mismatched-password rejection |
| FR-003–FR-004 | Product listing and existing name/price sorting on SauceDemo; demonstrate customer-rating descending sorting in a separate local demo |
| FR-005–FR-006 | Add one or two distinct products; reconcile badge, cart lines, quantities, and prices |
| FR-007 | Required checkout fields and missing-field precedence |
| FR-008–FR-009 | Overview reconciliation, order completion, confirmation, and empty cart |
| FR-010 | Visible errors and no progression after rejected sign-in or checkout |
| FR-011 | Full successful purchase journey on desktop Chromium, Firefox, and WebKit |

Keep the mapping in `tests/traceability.md`, linking each requirement to the approved
acceptance scenario and implementing test title. Review it whenever requirements or
scenario organization changes.

### 5. Reporting, Evidence, and Result Recording

- Generate a human-readable HTML report and machine-readable JSON result for each run.
  Preserve browser, timestamp, test ID, status, retry outcome, and evidence links in
  run output; associate each CI artifact with its workflow run, commit, and browser.
- Capture screenshots on failure and retain Playwright traces for failed tests. Keep
  evidence linked to the exact test result and browser run. Do not capture or publish
  secrets or real personal data.
- Store local output in ignored `test-results/` and `playwright-report/` folders. Upload
  CI reports, JSON results, screenshots, and traces as named workflow artifacts with
  repository-approved retention. Keep commit and workflow identifiers in the workflow
  summary or artifact metadata rather than introducing a separate result database.
- Set CI to fail when required tests fail. A limited retry may diagnose transient
  failures, but the report must preserve the initial failure and identify a test that
  passes only on retry as flaky.

### 6. Automated Execution and Defect Workflow

- Run the browser projects on pull requests and the repository's primary-branch
  workflow. Record each browser project's outcome separately so a failure is
  attributable to the engine and run.
- Triage a failure as an application defect, automation defect, environment issue, or
  intermittent/flaky result before assigning it. Do not automatically create a defect
  for every failure.
- Log confirmed defects in the client's approved tracker (use GitHub Issues only if it
  is the agreed tracker). Include requirement and scenario IDs, steps, expected and
  actual results, browser, environment, commit/run identifier, and relevant report or
  evidence links.
- Retest a fix with the exact failing scenario on the affected browser, then execute
  the impacted regression set. Run the full required browser suite before a release
  or demonstration milestone.

### 7. Requirement Change and Regression Process

- Review every requirement change for its affected acceptance criteria, FR identifiers,
  scenario IDs, test data, page objects, and browser coverage.
- Update the specification and traceability map first; then update affected test cases,
  fixtures, page objects, and automation scripts. For requirements unavailable in the
  public demo application, use a separate local demo and clearly record that limitation.
  Review related requirements for regressions.
- Record impact, risk, changed tests, and required regression scope in the change or
  defect record. Require review of both the specification change and automation change.
- Maintain a traceability map from FR-001 through FR-011 to scenarios and test files.
  A requirement without an automated test or an explicit exclusion must be visible.

## Validation and Readiness

The implementation is ready for demonstration when the full purchase journey passes
on all three supported desktop browsers; the required positive, negative, and boundary
scenarios pass in five consecutive clean demo runs; reports and failure evidence can
be retrieved for a run; and every in-scope FR has a traceable scenario. The first
implementation run must reconfirm the public demo's current behavior against the spec
before treating an application mismatch as a defect.

## Complexity Tracking

No constitution violations or additional architectural exceptions require tracking.
