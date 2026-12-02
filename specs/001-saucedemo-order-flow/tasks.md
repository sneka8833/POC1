---

description: "Actionable implementation tasks for SauceDemo end-to-end QA automation"
---

# Tasks: SauceDemo End-to-End QA Framework

**Input**: Design documents from `specs/001-saucedemo-order-flow/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, and `quickstart.md`

**Tests**: End-to-end scenarios are core deliverables of this feature and are included
as implementation tasks. No separate application unit or contract tests are in scope.

**Organization**: Tasks are grouped by the three independently testable user stories in
`spec.md`. Shared framework components are established before story work.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel with other marked tasks because it affects a different file
  and has no dependency on incomplete tasks.
- **[Story]**: Maps a task to its user story (`US1`, `US2`, or `US3`).
- Every task names the file or files to create, update, or validate.

## Phase 1: Setup

**Purpose**: Initialize the Node.js, TypeScript, Playwright, and CI project.

- [x] T001 [P] Create the npm project manifest and lockfile in `package.json` and `package-lock.json`, pin the supported Node.js LTS release in `.nvmrc` and `package.json` engines, and define Playwright Test, TypeScript, full-suite, per-browser, and type-check scripts.
- [x] T002 [P] Configure strict TypeScript compiler settings in `tsconfig.json`.
- [x] T003 [P] Ignore installed dependencies, local secrets, Playwright output, and generated reports in `.gitignore` (`node_modules/`, `.env`, `test-results/`, and `playwright-report/`).
- [x] T004 Configure desktop Chromium, Firefox, and WebKit projects, base URL, HTML and JSON reporters, failure screenshots, failure traces, and bounded CI retries in `playwright.config.ts`.
- [x] T005 Add the GitHub Actions workflow in `.github/workflows/e2e.yml` to install the pinned Node.js runtime and browsers, run each browser project on pull requests and the primary branch, expose credentials from approved secrets, and publish per-browser results and evidence.

---

## Phase 2: Foundational Framework

**Purpose**: Build shared environment, data, page-object, fixture, and traceability
components required by every user story.

- [x] T006 [P] Validate required demo credential environment variables and provide safe error messages without logging values in `src/support/environment.ts`.
- [x] T007 Define standard and locked-out account profiles by referencing environment variables, never literal passwords, in `tests/data/accounts.ts`.
- [x] T008 [P] Define deterministic synthetic checkout values and selected product data in `tests/data/checkout-data.ts`; require non-empty first name, last name, and zip/postal code, with no added format or length rules.
- [x] T009 [P] Create the login page object with sign-in actions and visible error accessors in `src/pages/LoginPage.ts`.
- [x] T010 [P] Create the inventory page object with product details, all four sort choices, and add-to-cart actions in `src/pages/InventoryPage.ts`.
- [x] T011 [P] Create the cart page object with badge count, product lines, quantities, prices, and checkout navigation in `src/pages/CartPage.ts`.
- [x] T012 [P] Create the checkout information page object with the three required fields, continue/cancel actions, and validation error access in `src/pages/CheckoutInformationPage.ts`.
- [x] T013 [P] Create the checkout overview page object with selected product lines, item total, tax, total, and finish action in `src/pages/CheckoutOverviewPage.ts`.
- [x] T014 [P] Create the order confirmation page object with success confirmation and empty-cart verification in `src/pages/OrderConfirmationPage.ts`.
- [x] T015 Extend the Playwright test fixture to provide typed page objects, isolated per-test page state, and shared environment/data setup in `src/fixtures/test.ts`.
- [x] T016 [P] Create the initial requirement-to-scenario traceability map for FR-001 through FR-011 in `tests/traceability.md`.

**Checkpoint**: Shared configuration, page objects, fixture, and test data are ready;
all story tests can be implemented independently.

---

## Phase 3: User Story 1 - Complete an Order (Priority: P1) - MVP

**Goal**: Verify the full successful login-to-order-confirmation journey.

**Independent Test**: From a clean demo session, use the standard account to select
two distinct products, complete checkout, and verify confirmation on Chromium, Firefox,
and WebKit.

### Tests and Implementation for User Story 1

- [x] T017 [P] [US1] Add the standard-account sign-in scenario and assert that the product listing is reached in `tests/e2e/order-flow.spec.ts`.
- [x] T018 [US1] Extend `tests/e2e/order-flow.spec.ts` to sort by price low to high, add two distinct products, and assert the cart badge and each cart line's name, quantity, and price.
- [x] T019 [US1] Complete `tests/e2e/order-flow.spec.ts` with synthetic checkout information, overview reconciliation, successful order completion, confirmation, and empty-cart assertions.

**Checkpoint**: User Story 1 is independently demonstrable across all three supported
desktop browsers.

---

## Phase 4: User Story 2 - Browse, Sort, and Reconcile Cart (Priority: P2)

**Goal**: Verify product sorting and cart accuracy independently of checkout completion.

**Independent Test**: Sign in, verify every displayed sort direction including price
boundaries and equal-price ties, then reconcile one-product and two-product carts.

### Tests and Implementation for User Story 2

- [x] T020 [P] [US2] Add inventory sorting scenarios for name ascending/descending and price ascending/descending, including lowest/highest prices and unordered equal-price ties, in `tests/e2e/catalog-cart.spec.ts`.
- [x] T021 [US2] Add one-product and two-product cart scenarios to `tests/e2e/catalog-cart.spec.ts`; assert badge count and exact selected product names, quantity, and displayed prices.

**Checkpoint**: User Story 2 passes without relying on User Story 1's completed order.

---

## Phase 5: User Story 3 - Receive Clear Validation for Rejected Input (Priority: P2)

**Goal**: Verify failed sign-in and incomplete checkout are rejected with visible errors
and no progression.

**Independent Test**: Test locked and mismatched-password sign-ins, then start a clean
checkout path and submit each required-field omission.

### Tests and Implementation for User Story 3

- [x] T022 [P] [US3] Add locked-out-account and mismatched-password scenarios to `tests/e2e/validation.spec.ts`; assert a visible sign-in error and that the product listing is not reached.
- [x] T023 [US3] Add checkout validation scenarios to `tests/e2e/validation.spec.ts` for all fields empty and each field missing individually; assert the first-missing-field order (first name, last name, postal code) and blocked progression.

**Checkpoint**: User Story 3 independently verifies all specified login and checkout
rejection behavior.

---

## Phase 6: Polish and Cross-Cutting Concerns

**Purpose**: Finalize change control, defect handling, evidence safety, regression, and
demonstration reporting.

- [x] T024 [P] Document failure classification, defect record fields, evidence links, exact-scenario retest, and impacted regression steps in `specs/001-saucedemo-order-flow/test-operations.md`, keeping the issue tracker tool-neutral.
- [x] T025 [P] Complete `tests/traceability.md` with final test IDs and a requirement-change procedure that updates affected scenarios in `specs/001-saucedemo-order-flow/spec.md`, cases in `tests/e2e/`, data in `tests/data/`, page objects in `src/pages/`, browser configuration in `playwright.config.ts`, npm scripts in `package.json`, and the mapped regression selection.
- [x] T026 [P] Verify `playwright.config.ts` and `.gitignore` preserve HTML/JSON results and failure evidence while excluding credentials and generated output from source control.
- [x] T027 [P] Verify `.github/workflows/e2e.yml` records each browser job's outcome and uploads uniquely named HTML, JSON, screenshot, and trace artifacts with workflow-run and commit metadata.
- [x] T028 Run the full configured Playwright suite five consecutive times, verify the targeted cross-browser purchase journey, retest fixed issues, and document validation outcomes and remaining limitations in `specs/001-saucedemo-order-flow/quickstart.md`.
---

## Dependencies and Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; T001-T003 can start in parallel.
- **Foundational (Phase 2)**: Depends on project setup. T006, T008-T014, and T016
  can be developed in parallel; T007 depends on T006; T015 depends on the environment,
  data, and page-object tasks. This phase blocks all user stories.
- **User Stories (Phases 3-5)**: Each depends on Phase 2. US1, US2, and US3 are
  independently testable and may be implemented in parallel after the foundation.
  Tasks within each story are ordered because they extend the same spec file.
- **Polish (Phase 6)**: Depends on all user-story scenarios. T024-T027 can run in
  parallel; T028 depends on their completion and the finished test suite.

### User Story Dependencies

- **US1 (P1)**: Starts after Phase 2; no dependency on US2 or US3.
- **US2 (P2)**: Starts after Phase 2; no dependency on US1 or US3.
- **US3 (P2)**: Starts after Phase 2; no dependency on US1 or US2.

### Dependency Graph

```text
T001-T003
    |
T004-T005
    |
T006-T016 (shared foundation; T007 after T006, T015 after page/data setup)
    |
    +-- US1: T017 -> T018 -> T019 --+
    +-- US2: T020 -> T021 ----------+--> T024-T027 (parallel) --> T028
    +-- US3: T022 -> T023 ----------+
```

### Parallel Opportunities

- **Setup**: T001, T002, and T003 edit separate files and can run concurrently.
- **Foundation**: T009-T014 create separate page-object files; T008 and T016 can also
  proceed in parallel with those tasks.
- **Story work**: After T015, the US1, US2, and US3 phases can be assigned to separate
  contributors because each owns a different test file.
- **Polish**: T024-T027 edit or validate separate documentation/configuration files;
  run them concurrently after the story tests exist.

---

## Parallel Example: User Story 1

User Story 1 is sequential because each task extends
`tests/e2e/order-flow.spec.ts`. After Phase 2, it can run alongside the separate US2
and US3 test files:

```text
Contributor A: T017 -> T018 -> T019 (tests/e2e/order-flow.spec.ts)
Contributor B: T020 -> T021 (tests/e2e/catalog-cart.spec.ts)
Contributor C: T022 -> T023 (tests/e2e/validation.spec.ts)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 setup and Phase 2 foundation.
2. Complete T017-T019 for the successful purchase journey.
3. Validate the full flow on Chromium, Firefox, and WebKit.
4. Confirm order confirmation, cart clearing, and HTML/JSON result output before
   presenting the MVP.

### Incremental Delivery

1. Complete setup and shared framework components.
2. Deliver US1 as the client-demo MVP.
3. Add US2 sorting and cart reconciliation.
4. Add US3 sign-in and checkout validation.
5. Complete defect/change workflows, five-run stability checks, and final reporting.

## Notes

- All tasks T001-T028 are marked complete based on the implementation and validation work recorded in this project.
- `[P]` tasks use separate files and have no dependency on incomplete tasks.
- `[US1]`, `[US2]`, and `[US3]` map to the prioritized stories in `spec.md`.
- The story scenarios are test implementation work because end-to-end automation is the
  requested product.
- Browser matrix, demo account scope, required checkout fields, and error expectations
  follow `spec.md`; do not add unapproved app behavior.

## Requirement Change: Customer Rating Sort

**Purpose**: Demonstrate the newly requested customer-rating descending sort while preserving the existing SauceDemo automation.

- [x] RC001 Update FR-004 in `specs/001-saucedemo-order-flow/spec.md` to include customer-rating descending sorting.
- [x] RC002 Create a separate local demo application in `demo/rating-sort.html` because the public SauceDemo application does not provide customer ratings.
- [x] RC003 Create an automated Playwright test in `tests/e2e/rating-sort.spec.ts`.
- [x] RC004 Add the new scenario and manual test case to the QA documentation.
- [x] RC005 Update both requirement traceability documents to map the new scenario and record partial coverage.
- [x] RC006 Update `plan.md` to document the requirement change and local demo limitation.
- [x] RC007 Execute the new rating-sort test across Chromium, Firefox, and WebKit and record the results.
- [x] RC008 Run regression tests for the existing SauceDemo sorting functionality.