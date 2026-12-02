# Requirement-to-Test Traceability

**Feature**: [SauceDemo Order Flow](../specs/001-saucedemo-order-flow/spec.md)
**Scope**: Approved functional requirements FR-001 through FR-011.

The scenario and test case IDs below come from the approved scenario catalog and
[QA test cases](../specs/001-saucedemo-order-flow/qa/test-cases.md). Test titles are
the current Playwright declarations; file links identify their implementation. This map records implementation, configured browser scope, and the latest recorded test execution results. Coverage status distinguishes actual application coverage from separate local demonstrations.

## Requirement Mapping

| Requirement | Approved scenario IDs | Approved test case IDs | Implementing Playwright test titles and files | Browser coverage |
|---|---|---|---|---|
| FR-001 | `SD-LOGIN-001`, `SD-CROSS-001` | `TC-SD-001`, `TC-SD-017` (login within full journey) | [order-flow.spec.ts](./e2e/order-flow.spec.ts): `SD-LOGIN-001 — Verify valid credentials reach the product listing` explicitly checks that the username field, password field, and login action are attached before submitting credentials; `SD-CROSS-001 — Complete the successful purchase journey` | `SD-LOGIN-001` and `SD-CROSS-001`: Chromium, Firefox, WebKit. |
| FR-002 | `SD-LOGIN-001`, `SD-LOGIN-002`, `SD-LOGIN-003`, `SD-CROSS-001` | `TC-SD-001`, `TC-SD-002`, `TC-SD-003`, `TC-SD-017` | [order-flow.spec.ts](./e2e/order-flow.spec.ts): `SD-LOGIN-001 — Verify valid credentials reach the product listing`; `SD-CROSS-001 — Complete the successful purchase journey`. [validation.spec.ts](./e2e/validation.spec.ts): `SD-LOGIN-002 - Incorrect password is rejected`; `SD-LOGIN-003 - Locked-out account is rejected` (**skipped and unexecuted**; approved locked-out credentials are unavailable). | Implemented and executable scenarios run on Chromium, Firefox, and WebKit. `SD-LOGIN-003` remains skipped and has no executed browser coverage. |
| FR-003 | `SD-CAT-001`, `SD-CROSS-001` | `TC-SD-004`, `TC-SD-017` (product selection within full journey) | [catalog-cart.spec.ts](./e2e/catalog-cart.spec.ts): `SD-CAT-001 - Verify available products expose the required details` checks every live product card for a non-empty name and displayed price and a visible Add to Cart action. [order-flow.spec.ts](./e2e/order-flow.spec.ts): `SD-CROSS-001 — Complete the successful purchase journey` selects products from the listing. | Listing scenario and `SD-CROSS-001`: Chromium, Firefox, and WebKit. |
| FR-004 | `SD-CAT-002`, `SD-CAT-003`, `SD-CAT-004`, `SD-CAT-NEW-001`, `SD-CROSS-001` | `TC-SD-005`, `TC-SD-006`, `TC-SD-007`, `TC-NEW-001`, `TC-SD-017` | [catalog-cart.spec.ts](./e2e/catalog-cart.spec.ts): Existing name and price sorting tests. [rating-sort.spec.ts](./e2e/rating-sort.spec.ts): `Verify products are sorted by customer rating from highest to lowest` (separate local demo application). [order-flow.spec.ts](./e2e/order-flow.spec.ts): `SD-CROSS-001` sorts by price ascending. | Existing catalog/cart regression: 27 passed across Chromium, Firefox, and WebKit. New local rating-sort test: 1 passed on Chromium, 1 passed on Firefox, and 1 passed on WebKit. Rating-sort coverage remains limited to the local demo. |
| FR-005 | `SD-CART-001`, `SD-CART-002`, `SD-CROSS-001` | `TC-SD-008`, `TC-SD-009`, `TC-SD-017` (cart within full journey) | [catalog-cart.spec.ts](./e2e/catalog-cart.spec.ts): `SD-CART-001 - Add one product and verify the cart line`; `SD-CART-002 - Add two distinct products and verify the cart lines`. [order-flow.spec.ts](./e2e/order-flow.spec.ts): `SD-CART-002 — Verify cart details for multiple selected products`; `SD-CROSS-001 — Complete the successful purchase journey` | Cart scenarios and `SD-CROSS-001`: Chromium, Firefox, and WebKit. |
| FR-006 | `SD-CART-001`, `SD-CART-002`, `SD-CROSS-001` | `TC-SD-008`, `TC-SD-009`, `TC-SD-017` (cart within full journey) | [catalog-cart.spec.ts](./e2e/catalog-cart.spec.ts): `SD-CART-001 - Add one product and verify the cart line`; `SD-CART-002 - Add two distinct products and verify the cart lines`. [order-flow.spec.ts](./e2e/order-flow.spec.ts): `SD-CART-002 — Verify cart details for multiple selected products`; `SD-CROSS-001 — Complete the successful purchase journey` | Cart scenarios and `SD-CROSS-001`: Chromium, Firefox, and WebKit. |
| FR-007 | `SD-CHK-001`, `SD-CHK-002`, `SD-CHK-003`, `SD-CHK-004`, `SD-CHK-005`, `SD-CHK-007`, `SD-CROSS-001` | `TC-SD-010`, `TC-SD-011`, `TC-SD-012`, `TC-SD-013`, `TC-SD-014`, `TC-SD-018`, `TC-SD-017` (valid checkout within full journey) | [validation.spec.ts](./e2e/validation.spec.ts): `SD-CHK-001 - First name missing`; `SD-CHK-002 - Last name missing`; `SD-CHK-003 - Postal code missing`; `SD-CHK-004 - All checkout fields empty`; `SD-CHK-007 - Progressive checkout validation`. [order-flow.spec.ts](./e2e/order-flow.spec.ts): `SD-CROSS-001 — Complete the successful purchase journey` exercises valid checkout and verifies progression to overview. | Checkout validation scenarios and `SD-CROSS-001`: Chromium, Firefox, and WebKit. |
| FR-008 | `SD-CHK-005`, `SD-CHK-006`, `SD-CROSS-001` | `TC-SD-014`, `TC-SD-015`, `TC-SD-017` (overview within full journey) | [order-flow.spec.ts](./e2e/order-flow.spec.ts): `SD-CROSS-001 — Complete the successful purchase journey` verifies overview lines, matching quantities by product name, and the item total, tax, and total labels. There are no separate Playwright tests titled `SD-CHK-005` or `SD-CHK-006`. | The integrated overview checks run on Chromium, Firefox, and WebKit as part of `SD-CROSS-001`. |
| FR-009 | `SD-ORDER-001`, `SD-CROSS-001` | `TC-SD-016`, `TC-SD-017` (order completion within full journey) | [order-flow.spec.ts](./e2e/order-flow.spec.ts): `SD-CROSS-001 — Complete the successful purchase journey` verifies order confirmation and an empty cart. No separate Playwright test titled `SD-ORDER-001` is present. | Chromium, Firefox, WebKit through `SD-CROSS-001`. |
| FR-010 | `SD-LOGIN-002`, `SD-LOGIN-003`, `SD-CHK-001`, `SD-CHK-002`, `SD-CHK-003`, `SD-CHK-004`, `SD-CHK-007` | `TC-SD-002`, `TC-SD-003`, `TC-SD-010`, `TC-SD-011`, `TC-SD-012`, `TC-SD-013`, `TC-SD-018` | [validation.spec.ts](./e2e/validation.spec.ts): `SD-LOGIN-002 - Incorrect password is rejected`; `SD-LOGIN-003 - Locked-out account is rejected` (**skipped and unexecuted**); `SD-CHK-001 - First name missing`; `SD-CHK-002 - Last name missing`; `SD-CHK-003 - Postal code missing`; `SD-CHK-004 - All checkout fields empty`; `SD-CHK-007 - Progressive checkout validation` | Implemented and executable scenarios run on Chromium, Firefox, and WebKit. `SD-LOGIN-003` remains skipped because approved credentials are unavailable. |
| FR-011 | `SD-CROSS-001` | `TC-SD-017` | [order-flow.spec.ts](./e2e/order-flow.spec.ts): `SD-CROSS-001 — Complete the successful purchase journey` | Chromium, Firefox, WebKit. |


## Coverage Status and Remaining Gaps

- **FR-001 / `SD-LOGIN-001` / `TC-SD-001`**: the test explicitly checks the username field, password field, and login action are attached before submitting credentials, then verifies that valid sign-in reaches the product listing.

- **FR-003 / `SD-CAT-001` / `TC-SD-004`**: the live listing test checks every displayed product card for a non-empty name and price and a visible Add to Cart action. No fixed catalog size or product details are assumed.

- **FR-004 / `SD-CAT-004` / `TC-SD-007`**: ascending and descending tie checks derive equal-price pairs from live displayed prices and verify their group placement using the respective sort direction, without requiring relative product-name order. If live inventory has no equal-price pair, the tie-specific test is skipped as not applicable; that outcome is not a pass, and applicability depends on the inventory at execution time.

- **FR-004 / `SD-CAT-NEW-001` / `TC-NEW-001`**: the new customer-rating descending sort passed on Chromium, Firefox, and WebKit using the separate local demo application. The existing catalog/cart regression suite also passed all 27 tests across the three browsers. However, the public SauceDemo application does not provide customer ratings, so the new rating-sort behavior has not been verified against the actual SauceDemo application. FR-004 therefore remains partially covered.

- **FR-002 and FR-010 / `SD-LOGIN-003` / `TC-SD-003`**: the test declaration exists, but it is explicitly skipped because approved locked-out credentials are unavailable. This scenario remains unexecuted and is not passed or covered by an executed browser result. No credentials are inferred or invented.

- **FR-008 / `SD-CHK-005` and `SD-CHK-006`**, and **FR-009 / `SD-ORDER-001`**: these outcomes are implemented within [order-flow.spec.ts](./e2e/order-flow.spec.ts)'s `SD-CROSS-001 — Complete the successful purchase journey`: it submits checkout information, verifies overview line count, names, prices, quantities against the matching cart lines by product name, and summary labels, finishes the order, then verifies confirmation and an empty cart. There are no separate Playwright tests titled `SD-CHK-005`, `SD-CHK-006`, or `SD-ORDER-001`.

- Browser coverage is configured for all implemented and executable approved scenarios on desktop Chromium, Firefox, and WebKit. `SD-LOGIN-003` remains skipped until approved locked-out account credentials are available. Equal-price checks may be skipped when live inventory has no equal-price pair. Skipped and not-applicable outcomes are not passes.

- Proposed product-removal scenarios are excluded because they are not approved requirements. No other requirements, scenario IDs, test case IDs, or test titles are added by this map.


## Remaining Prerequisites

- `SD-LOGIN-003` / `TC-SD-003` cannot be executed until approved locked-out account
  credentials are made available through the approved test-data source. The test
  remains explicitly skipped and unexecuted; no credentials are assumed.
- The equal-price checks are applicable only when the live inventory contains an
  equal-price pair. A not-applicable skip is not a passing result.

## Requirement Change Management

1. Review each proposed requirement change against the approved specification and
   clarify its acceptance criteria before implementation.
2. Identify affected approved requirements and scenarios, then use this RTM to find
   their mapped test cases and existing automation.
3. Update the specification and RTM first, preserving the approved requirement and
   scenario identifiers and recording any coverage impact.
4. Review and update affected QA test cases and test data. Keep credentials approved
   and external to source control; use synthetic checkout data.
5. Review and update affected automation tests, page objects, and browser
   configuration as needed to implement the approved change. Review and update npm
   scripts in `package.json` when the change affects test execution or regression
   commands.
6. Select mapped regression tests from the affected requirements and scenarios, and
   execute them on the required browser coverage.
7. Record the impact, risk, changed tests, and regression scope, along with run
   identifiers and results. Distinguish passed, failed, skipped, and not-applicable
   outcomes; do not report skipped checks as passed.
