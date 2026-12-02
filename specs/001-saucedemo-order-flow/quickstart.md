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

**Validation date:** 2026-12-02

### Five consecutive full-suite runs

The complete Playwright suite was executed five consecutive times using:

`npx.cmd playwright test --workers=1`

Each run executed 57 tests across Chromium, Firefox, and WebKit.

| Run | Passed | Skipped | Failed |
|---|---:|---:|---:|
| Run 1 | 54 | 3 | 0 |
| Run 2 | 54 | 3 | 0 |
| Run 3 | 54 | 3 | 0 |
| Run 4 | 54 | 3 | 0 |
| Run 5 | 54 | 3 | 0 |
| **Total executions** | **270** | **15** | **0** |

All five runs completed without failures.

The three skipped tests represent the locked-out account scenario, which remains skipped in each browser project until an approved locked-out account fixture is available. Skipped tests are not counted as passed.

### Earlier targeted purchase journey retests

- Chromium purchase journey repeated five times: 5 passed.
- WebKit purchase journey repeated five times: 5 passed.

### Historical intermittent WebKit timeout

An intermittent timeout was previously observed in `SD-CROSS-001 - Complete the successful purchase journey`.

The test timed out while waiting for cart items on the checkout overview page. The failure snapshot showed the application still on the checkout information page, with the First Name field empty.

Investigation included reviewing the checkout page object, test data, and fixture. Assertions were added to verify that checkout fields contain the expected values after filling them.

No deterministic root cause was established.

An earlier full-suite attempt also experienced a Firefox page-setup timeout. This did not recur during the latest five full-suite runs.

### Remaining issues and limitations

- The latest five full-suite runs completed with zero failures.
- The earlier intermittent WebKit timeout did not recur in the latest five full-suite runs.
- Its root cause has not been conclusively established.
- The locked-out account scenario remains skipped until an approved test account fixture is available.
- Skipped tests must continue to be reported separately from passed tests.

## Failure Follow-Up

1. Open the HTML report and the failing test's screenshot/trace.
2. Confirm browser, commit, test data profile, and run ID; classify the cause as
   application, automation, environment, or intermittent.
3. Record a confirmed defect in the client's approved tracker with requirement and
   scenario IDs and evidence links.
4. After a fix, rerun the failing scenario on the affected browser, then run its mapped
   regression set. Run the full browser matrix before release or client demonstration.