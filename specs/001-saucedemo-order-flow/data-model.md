# Test Data and Execution Model

This model describes records used to organize requirements, scenarios, test inputs,
execution results, evidence, and defect follow-up. It does not introduce an application
database or prescribe an implementation schema.

## Entities

### Requirement

- **Fields**: requirement ID (`FR-001` through `FR-011`), statement, specification
  section, priority or risk, status.
- **Validation**: IDs are unique and stable; changed statements retain an impact
  history; every in-scope requirement maps to at least one scenario or an approved
  exclusion.

### Scenario

- **Fields**: scenario ID, title, type (positive, negative, or boundary), preconditions,
  user actions, expected visible outcomes, linked requirement IDs, browser scope,
  test status.
- **Validation**: acceptance expectations are observable; each scenario links to one
  or more requirements; negative cases assert both the error and blocked progression.

### Test Data Profile

- **Fields**: profile name, account role, credential source reference, selected product
  identifiers, checkout values, state-reset requirement.
- **Validation**: use only demo accounts and synthetic data; store credential source
  references rather than secret values; required checkout values are non-empty for
  positive checkout scenarios; sensitive values are never serialized to reports.

### Browser Execution

- **Fields**: run ID, timestamp, commit/revision, environment, browser engine, browser
  version, scenario ID, result status, duration, retry count, error summary.
- **Validation**: status is pass, fail, skipped, or flaky; retries do not erase the
  initial failure; each result identifies a browser and run.

### Evidence Artifact

- **Fields**: artifact type (HTML report, JSON result, screenshot, or trace), path or
  artifact reference, run ID, scenario ID, browser, creation time, retention policy.
- **Validation**: every failure artifact links to its test result; artifacts contain
  no credentials or real personal/payment information; generated evidence is excluded
  from source control.

### Defect

- **Fields**: tracker ID, summary, requirement IDs, scenario ID, severity/priority,
  reproducible steps, expected result, actual result, environment/browser, run ID,
  evidence references, fix version, retest status.
- **Validation**: confirmed defects include enough information to reproduce and verify;
  the issue links back to a test and requirement where applicable.

### Change Impact

- **Fields**: change ID, affected requirement IDs, affected scenarios, impacted test
  files, data profiles, page objects, browser coverage, risk, regression selection,
  review status.
- **Validation**: no affected requirement is closed without updating or explicitly
  retaining its test mapping; impact review precedes implementation.

## Relationships

- A **Requirement** maps to one or more **Scenarios**.
- A **Scenario** can use one or more **Test Data Profiles** and runs in multiple
  **Browser Executions**.
- A **Browser Execution** may produce multiple **Evidence Artifacts**.
- A **Defect** refers to one or more failed **Browser Executions** and their evidence.
- A **Change Impact** identifies affected **Requirements**, **Scenarios**, data
  profiles, and regression executions.

## Test Data Boundaries

- Keep account credentials in environment variables locally or approved GitHub Actions
  secrets in CI.
- Keep synthetic checkout values in reviewed fixtures; do not use production identity
  or payment data.
- Start each test with an isolated browser context and an explicit application state.
- Do not persist passwords, secret environment values, or real personal information
  in JSON results, reports, screenshots, traces, or issue descriptions.
