# QA Test Operations

This guide describes how to investigate test failures, record confirmed defects,
manage run evidence, retest fixes, and select regression coverage. Use the client's
approved issue tracker; this process does not prescribe a specific tool.

## Failure Triage and Classification

Investigate each failed test before deciding what it represents. Review the test result,
browser, environment, run and commit identifiers, test data profile, and available
HTML report, screenshot, and trace. Confirm whether the failure can be reproduced and
whether the scenario still matches the approved requirement.

Classify the observed failure as one of the following:

| Classification | Use when |
|---|---|
| Application defect | The application reproducibly behaves differently from the approved expected result under the recorded conditions. |
| Automation defect | The test, locator, fixture, or automation setup is incorrect or does not reliably represent the approved scenario. |
| Environment issue | The run is affected by an unavailable or unhealthy dependency, browser setup, network, or other execution environment condition. |
| Intermittent/flaky result | The same scenario has inconsistent outcomes under materially unchanged conditions, including a failure that passes on retry. Preserve and report the initial failure. |

A failed test is evidence to investigate, not proof of an application defect. It can
result from automation errors, environment problems, or transient behavior. Recording
every failure as a defect before triage can create inaccurate or duplicate reports and
obscure confirmed application issues. Record the test outcome even when investigation
does not confirm a defect.

## Recording a Confirmed Defect

Create a defect record in the client's approved issue tracker only after triage confirms
an application defect. Include:

| Field | What to record |
|---|---|
| Requirement ID | The affected approved functional requirement, when applicable. |
| Scenario ID | The approved scenario that exposed the issue. |
| Test case ID | The mapped test case, when one is assigned. |
| Reproduction steps | The minimum clear steps and prerequisites needed to reproduce the result. |
| Expected result | The behavior specified by the approved requirement or scenario. |
| Actual result | The observed behavior, including the relevant error or mismatch. |
| Browser and environment | Browser engine and version when available, plus relevant environment details. |
| Run or commit identifier | The test run ID and associated commit/revision. |
| Evidence references | Links or artifact references for the result, report, screenshot, and trace. |

Record impact, risk, affected tests, and the proposed regression scope when they are
known. Do not invent missing requirement details or classify an unconfirmed test failure
as an application defect.

## Evidence Management

For each failed result, associate available evidence with the exact test result, scenario,
browser, and run:

- **HTML report**: Link to the report entry for the failed test or the containing
  run/report artifact.
- **Screenshot**: Link the failure screenshot to the same test result and run.
- **Playwright trace**: Link the trace for the failed test and browser execution.

Use the repository's local ignored output folders or the corresponding CI artifacts.
Record artifact paths or references in the test result or defect record. Preserve the
initial failure when retries occur, and identify a pass-on-retry outcome as flaky.
Evidence must not expose credentials or real personal/payment information.

## Retesting a Fix

1. Identify the confirmed defect, its failing scenario, and the affected browser.
2. Rerun that exact scenario on the affected browser using the approved test data and
   equivalent relevant conditions.
3. Record the retest run or commit identifier, browser/environment, outcome, and links
   to any new evidence.
4. Update the defect's retest status in the approved tracker. Keep the original failure
   and its evidence available for comparison.
5. If the exact scenario still fails, continue triage and update the defect record; do
   not report the fix as verified.

## Selecting and Recording Regression Tests

After retesting, identify which approved requirements may be affected by the fix. Use the
requirement traceability matrix (RTM) in [tests/traceability.md](../../tests/traceability.md)
to find the linked scenarios, test cases, and tests. Include related coverage where the
change can affect shared behavior, data, page objects, fixtures, or browser coverage.

Run the selected impacted regression tests and record:

- Affected requirement IDs and the reason for the selection.
- Selected scenario IDs, test case IDs, and browser coverage.
- Run/commit identifiers and individual outcomes, including skips, failures, retries,
  or flaky results.
- Links to the relevant reports and failure evidence.

Run the full required browser suite before a release or client demonstration milestone.
Keep the regression selection and results linked to the defect or change record.
