# Research: SauceDemo End-to-End QA Framework

**Date**: 2026-11-30

**Scope**: Resolve framework choices for the approved SauceDemo specification. No
application code or automation scripts are created in this planning phase.

## Decisions

### Test runner and language

- **Decision**: Use Playwright Test with TypeScript on a pinned Node.js LTS release and
  npm.
- **Rationale**: Playwright Test provides the browser test runner, assertions, browser
  projects, fixtures, and reporting needed by this single internal suite. TypeScript
  supports typed page objects and test data. npm is the default package manager for a
  Node.js project and its lockfile supports repeatable CI installs.
- **Alternatives considered**: Cypress, WebdriverIO, and a custom runner. They add a
  second ecosystem or require recreating runner features without a requirement for
  them. pnpm or Yarn may be reconsidered if the client standardizes on them.

### Browser coverage

- **Decision**: Configure desktop Chromium, Firefox, and WebKit projects and run the
  same required scenarios in each.
- **Rationale**: This directly implements FR-011 and provides explicit engine-level
  outcomes without adding mobile scope.
- **Alternatives considered**: Chromium-only coverage was rejected because it conflicts
  with the approved browser matrix. Mobile viewports are excluded by the spec.

### Isolation, fixtures, and Page Object Model

- **Decision**: Use isolated test contexts and lightweight shared fixtures. Page
  objects encapsulate locators and interactions; scenario specs own behavior
  assertions.
- **Rationale**: Isolated contexts reduce order dependence; focused page objects keep
  selectors in one place while test assertions stay visible and traceable.
- **Alternatives considered**: A single large end-to-end script and global shared page
  state were rejected because they make failures difficult to localize and tests
  non-independent.

### Test data and secrets

- **Decision**: Keep deterministic synthetic checkout values in reviewed test data and
  read account credentials from local environment variables or approved CI secrets.
- **Rationale**: This meets the constitution's test-data and confidentiality rules and
  avoids putting credentials in source control or result artifacts.
- **Alternatives considered**: Embedding credentials in source, command-line arguments,
  or reports was rejected. No application database or external data service is
  required for the specified demo flow.

### Reporting and failure evidence

- **Decision**: Produce Playwright HTML and JSON reports, failure screenshots, and
  failure traces. Keep output local in ignored folders and publish CI output as
  workflow artifacts.
- **Rationale**: HTML supports review by a client audience; JSON supports automated
  result recording and downstream processing; screenshots and traces support diagnosis.
  Artifact retention should follow repository policy rather than an invented duration.
- **Alternatives considered**: Console output alone was rejected because it is not
  sufficient for repeatable result recording or failure analysis. A custom reporter is
  deferred unless built-in output proves insufficient.

### CI and run result retention

- **Decision**: Use GitHub Actions to install dependencies, install the selected
  Playwright browser, run each browser project, and publish per-browser report/evidence
  artifacts. Retain the native workflow conclusion as the pass/fail gate.
- **Rationale**: Per-browser outcomes make failures attributable. GitHub workflow
  artifacts can preserve test output after a run and can have a named artifact and
  retention period.
- **Alternatives considered**: Storing run output in the source repository was rejected
  because it creates noisy changes and may retain sensitive evidence. Automatic defect
  creation is deferred to avoid creating duplicate or false tickets.

### GitHub Copilot use

- **Decision**: Use GitHub Copilot as an optional development assistant for drafting
  tests, refactors, and test documentation; require engineer review and execution
  before accepting suggestions. Do not make Copilot a test runtime dependency.
- **Rationale**: This respects the specified technology/tooling context while keeping
  test results deterministic and independently reproducible.
- **Alternatives considered**: Runtime generation of test code or test outcomes by an
  AI assistant was rejected because it would make execution and evidence
  non-deterministic.

### Defect and requirement-change workflow

- **Decision**: Record confirmed defects in the client's approved issue tracker and
  link defects and test results to requirement/scenario IDs. Use a traceability map to
  select retests and regression tests after fixes or requirement changes.
- **Rationale**: The repository does not establish a client defect system. This keeps
  the process tool-neutral while still defining the required defect data and linkage.
- **Alternatives considered**: Assuming a specific external defect service or
  automatically filing every failed test was rejected until the client selects a
  tracker and triage policy.

## References

- Playwright Test configuration: https://playwright.dev/docs/test-configuration
- Playwright fixtures: https://playwright.dev/docs/test-fixtures
- Playwright reporters: https://playwright.dev/docs/test-reporters
- Playwright trace viewer: https://playwright.dev/docs/trace-viewer-intro
- Playwright best practices: https://playwright.dev/docs/best-practices
- GitHub Actions workflow artifacts: https://docs.github.com/en/actions/tutorials/store-and-share-data

The GitHub Actions artifact reference confirms artifacts are intended to retain and
share test outputs, with configurable retention subject to repository policy. The
Playwright links are the authoritative implementation references to consult when
versions are selected during setup.

## Resolved Unknowns

- Package manager: npm, with a committed lockfile.
- Node.js version: supported LTS release, pinned as part of project setup.
- CI provider: GitHub Actions.
- Browser scope: desktop Chromium, Firefox, and WebKit.
- Defect tracker: client's approved tracker; not assumed by this plan.
- External contracts: none; this is an internal test suite.
