# Quickstart: SauceDemo E2E Validation

This is the planned validation guide for the implementation phase. It documents
commands and expected results only; no automation scripts or project code are created
by `/speckit-plan`.

## Prerequisites

- A supported Node.js LTS release and npm, pinned by the project once initialized.
- Repository access and the approved SauceDemo demo account.
- Access to the public application at `https://www.saucedemo.com/`.
- In CI, access to the approved GitHub Actions secrets and workflow-artifact retention
  policy.

## First-Time Setup (After Project Initialization)

1. Install the exact dependencies from the committed lockfile:

   ```powershell
   npm ci
   ```

2. Install the supported desktop browsers through the project's Playwright setup:

   ```powershell
   npx playwright install chromium firefox webkit
   ```

3. Configure local demo credentials as environment variables named
   `SAUCEDEMO_USERNAME` and `SAUCEDEMO_PASSWORD`. Use the approved demo account and
   never add the values to source control or print them to logs.

## Planned Validation Commands

Run these after implementation defines the project scripts and Playwright configuration:

```powershell
npx playwright test
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright show-report
```

The all-project command must run the approved scenarios on desktop Chromium, Firefox,
and WebKit. Browser-specific commands support focused diagnosis and retesting.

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

## Failure Follow-Up

1. Open the HTML report and the failing test's screenshot/trace.
2. Confirm browser, commit, test data profile, and run ID; classify the cause as
   application, automation, environment, or intermittent.
3. Record a confirmed defect in the client's approved tracker with requirement and
   scenario IDs and evidence links.
4. After a fix, rerun the failing scenario on the affected browser, then run its mapped
   regression set. Run the full browser matrix before release or client demonstration.
