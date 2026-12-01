# Quickstart: SauceDemo E2E Validation

This guide documents the setup, execution, expected results, and verified
validation outcomes for the SauceDemo E2E automation project.

## Prerequisites

- A supported Node.js version and npm, pinned by the project.
- Repository access and the approved SauceDemo demo account.
- Access to the public application at `https://www.saucedemo.com/`.
- In CI, access to the approved GitHub Actions secrets and workflow-artifact retention
  policy.

## First-Time Setup

1. Install the exact dependencies from the committed lockfile:

   ```powershell
   npm ci
   ```

2. Install the supported desktop browsers through Playwright:

   ```powershell
   npx playwright install chromium firefox webkit
   ```

3. Configure local demo credentials as environment variables named
   `SAUCEDEMO_USERNAME` and `SAUCEDEMO_PASSWORD`. Use the approved demo account and
   never add the values to source control or print them to logs.

## Validation Commands

Run the following commands from the project root.

### Run all browser projects

```powershell
npx.cmd playwright test --workers=1
```

### Run individual browsers

```powershell
npm.cmd run test:chromium -- --workers=1
npm.cmd run test:firefox -- --workers=1
npm.cmd run test:webkit -- --workers=1
```

### Run a specific scenario

```powershell
npm.cmd run test:webkit -- --grep "SD-CHK-003" --workers=1
```

### Repeat a scenario five times

```powershell
npm.cmd run test:webkit -- --grep "SD-CHK-003" --workers=1 --repeat-each=5
```

### TypeScript validation

```powershell
npx.cmd tsc --noEmit
```

### Open the HTML report

```powershell
npx.cmd playwright show-report
```

## Expected Results

- Positive runs reach order confirmation and leave the cart empty.
- Sorting results match the selected product key and direction; cart line details match
  the selected products.
- Locked-account, incorrect-password, and missing-checkout-field tests show errors and
  do not advance to the next journey stage.
- The HTML report summarizes each browser and scenario. The JSON result records each
  test outcome, including retries. Failed tests have an associated screenshot and
  trace.
- Local reports and evidence are written under ignored output folders. CI uploads
  per-browser output as named workflow artifacts.

## Verified Validation Results

**Validation date:** 2026-12-01

### Five consecutive full-suite runs

The complete Playwright suite was executed five consecutive times using:

```powershell
npx.cmd playwright test --workers=1
```

Each run reported 57 tests across the configured browser projects.

| Run | Passed | Skipped | Failed |
|---|---:|---:|---:|
| Run 1 | 20 | 37 | 0 |
| Run 2 | 20 | 37 | 0 |
| Run 3 | 20 | 37 | 0 |
| Run 4 | 20 | 37 | 0 |
| Run 5 | 20 | 37 | 0 |
| **Total** | **100** | **185** | **0** |

All five consecutive acceptance runs completed without failures.

The skipped tests are reflected in the Playwright results. Some scenarios are
intentionally restricted to specific browsers through test skip annotations.
For example, the checkout validation scenarios and catalog/cart scenarios have
Chromium-only restrictions. Skipped tests are not counted as passed tests.

### WebKit purchase journey retest

An intermittent failure was observed in:

`SD-CROSS-001 - Complete the successful purchase journey`

**Observed failure:** The test timed out while waiting for cart items on the checkout
overview page. The failure snapshot showed that the application was still on the
checkout information page, with the First Name field empty.

**Investigation performed:**

- Reviewed `CheckoutInformationPage.ts` and its field-fill method.
- Verified the checkout test data (`Test`, `User`, `12345`).
- Reviewed the checkout fixture in `src/fixtures/test.ts`.
- Added assertions to verify that the checkout fields contain the expected values
  after filling them.

No deterministic root cause was established from the investigation.

**Retest results:**

- Targeted Chromium purchase journey repeated five times: 5 passed.
- Targeted WebKit purchase journey repeated five times: 5 passed.
- Five consecutive final full-suite runs: 100 passed, 185 skipped, 0 failed.

An earlier full-suite attempt also experienced a Firefox page-setup timeout.
The isolated Firefox validation test was subsequently skipped as expected because
that scenario is restricted to Chromium.

### Remaining issues

- No failures occurred in the final five consecutive full-suite runs.
- The intermittent WebKit timeout did not recur during the five targeted WebKit
  retests or the final five full-suite runs.
- The root cause of the intermittent WebKit timeout has not been conclusively
  established.
- The configured skipped tests remain skipped. Their conditions should be reviewed
  before expanding browser coverage.

## Failure Follow-Up

1. Open the HTML report and the failing test's screenshot/trace.
2. Confirm browser, commit, test data profile, and run ID; classify the cause as
   application, automation, environment, or intermittent.
3. Record a confirmed defect in the client's approved tracker with requirement and
   scenario IDs and evidence links.
4. After a fix, rerun the failing scenario on the affected browser, then run its mapped
   regression set. Run the full browser matrix before release or client demonstration.