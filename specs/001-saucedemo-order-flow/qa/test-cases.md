# SauceDemo Manual Test Cases

**Specification**: [spec.md](../spec.md)
**Approved scenarios**: [e2e-test-scenarios.md](./e2e-test-scenarios.md)
**Test data**: [test-data.md](./test-data.md)
**Created**: 2026-11-30
**Scope**: Finalized requirements FR-001 through FR-011 only. Product-removal cases
remain excluded because removal is not an approved requirement.

## Execution Notes

- Use a clean, signed-out session for each case unless its preconditions state otherwise.
- Use only approved demo account profiles and synthetic checkout data. Do not record
  passwords or real personal/payment information.
- Use the reusable data profiles and prerequisites in [test-data.md](./test-data.md).
- Use the current catalog and displayed prices. Do not assume a fixed catalog size,
  order among equal sort keys, tax rate, or tax calculation formula.
- `Automation Candidate: Yes` indicates the case is suitable for future automation;
  this document contains no scripts.

## Test Cases

| Test Case ID | Requirement ID | Test Scenario | Test Case Title | Preconditions | Execution Steps | Expected Result | Priority | Test Type | Automation Candidate (Yes/No) |
|---|---|---|---|---|---|---|---|---|---|
| TC-SD-001 | FR-001, FR-002 | SD-LOGIN-001 — Valid standard demo sign-in | Verify valid credentials reach the product listing | User is signed out; SauceDemo login page is available; standard demo account profile is authorized and available. | 1. Open `https://www.saucedemo.com/`.<br>2. Verify the username field, password field, and login action are present.<br>3. Enter the credentials from [test-data.md](./test-data.md).<br>4. Submit the login form. | The login form accepts the credentials; the user is authenticated and the product listing is displayed. | P1 | Positive | Yes |
| TC-SD-002 | FR-002, FR-010 | SD-LOGIN-002 — Incorrect password | Verify an incorrect password is rejected | User is signed out and the login page is displayed. | 1. Enter the username and incorrect password from the mapped entry in [test-data.md](./test-data.md).<br>2. Submit the login form. | A user-visible sign-in error appears; the user remains unauthenticated on the login page and does not reach the product listing. | P1 | Negative | Yes |
| TC-SD-003 | FR-002, FR-010 | SD-LOGIN-003 — Locked-out account | Verify a locked-out account is rejected | User is signed out and the login page is displayed. | 1. Enter the locked-out account credentials from the mapped entry in [test-data.md](./test-data.md).<br>2. Submit the login form. | A user-visible error identifies the locked-out condition; the user remains unauthenticated and does not reach the product listing. | P1 | Negative | Yes |
| TC-SD-004 | FR-003 | SD-CAT-001 — Product listing details | Verify available products expose the required details | User is signed in with the standard demo account and the product listing is displayed. | 1. Review each displayed product.<br>2. For each product, inspect its name and displayed price.<br>3. Verify an add-to-cart action is available. | Every displayed product has a name, displayed price, and add-to-cart action. No fixed product count is required. | P1 | Positive | Yes |
| TC-SD-005 | FR-004 | SD-CAT-002 — All sort choices | Verify name and price sorting in both directions | User is signed in and the product listing contains at least two products. | 1. Select name ascending and inspect the product-name order.<br>2. Select name descending and inspect the order.<br>3. Select price ascending and inspect the price order.<br>4. Select price descending and inspect the order. | Names and prices follow each selected key and direction. Equal-key products may appear in either relative order. | P2 | Positive | Yes |
| TC-SD-006 | FR-004 | SD-CAT-003 — Price-sort boundaries | Verify minimum and maximum displayed prices at sort boundaries | User is signed in and products with displayed prices are available. | 1. Select price ascending and inspect the first and last prices.<br>2. Select price descending and inspect the first and last prices. | In ascending order, the minimum is first and maximum last; in descending order, the maximum is first and minimum last. | P2 | Boundary | Yes |
| TC-SD-007 | FR-004 | SD-CAT-004 — Equal-price products | Verify price sorting when products share a price | User is signed in; the current listing contains at least two products with the same displayed price. | 1. Select price ascending and inspect the sequence of displayed prices around the equal-price products.<br>2. Select price descending and repeat the inspection. | Prices remain non-decreasing in ascending order and non-increasing in descending order. No relative order is required within a tie. If no equal-price pair is available, mark the case blocked or not applicable; do not invent data. | P2 | Boundary | Yes |
| TC-SD-008 | FR-005, FR-006 | SD-CART-001 — Add one product | Verify one selected product appears in the cart | User is signed in; cart is empty; product listing is displayed. | 1. Record the selected product's name and price from the listing.<br>2. Add that product once.<br>3. Inspect the cart indicator.<br>4. Open the cart and inspect its line. | The indicator reflects one selected product. The cart contains one line with the selected name and price and quantity one. | P1 | Positive, Boundary | Yes |
| TC-SD-009 | FR-005, FR-006 | SD-CART-002 — Add two distinct products | Verify cart details for multiple selected products | User is signed in; cart is empty; product listing is displayed. | 1. Record both products' names and prices from the listing.<br>2. Add each product once.<br>3. Inspect the cart indicator.<br>4. Open the cart and compare its lines with the two selected products. | The indicator reflects two products. Exactly the selected products appear; each has quantity one and its displayed name and price match the listing. | P1 | Positive | Yes |
| TC-SD-010 | FR-007, FR-010 | SD-CHK-001 — First name missing | Verify first name is required when other fields are populated | User is signed in, a product is in the cart, and the checkout information page is displayed. | 1. Leave first name empty.<br>2. Enter the last name and zip/postal code from the mapped entry in [test-data.md](./test-data.md).<br>3. Continue checkout. | A visible required-field error identifies first name. The user remains on the checkout information page and does not reach the overview. | P2 | Negative, Boundary | Yes |
| TC-SD-011 | FR-007, FR-010 | SD-CHK-002 — Last name missing | Verify last name is required when first name and postal code are populated | User is signed in, a product is in the cart, and the checkout information page is displayed. | 1. Enter the first name and zip/postal code from the mapped entry in [test-data.md](./test-data.md).<br>2. Leave last name empty.<br>3. Continue checkout. | A visible required-field error identifies last name. The user remains on the checkout information page and does not reach the overview. | P2 | Negative, Boundary | Yes |
| TC-SD-012 | FR-007, FR-010 | SD-CHK-003 — Zip/postal code missing | Verify zip/postal code is required when names are populated | User is signed in, a product is in the cart, and the checkout information page is displayed. | 1. Enter the first and last names from the mapped entry in [test-data.md](./test-data.md).<br>2. Leave zip/postal code empty.<br>3. Continue checkout. | A visible required-field error identifies zip/postal code. The user remains on the checkout information page and does not reach the overview. | P2 | Negative, Boundary | Yes |
| TC-SD-013 | FR-007, FR-010 | SD-CHK-004 — All checkout fields empty | Verify required-field precedence when all values are empty | User is signed in, a product is in the cart, and the checkout information page is displayed. | 1. Leave all three fields empty.<br>2. Continue checkout. | The first visible required-field error identifies first name. The user remains on checkout information and cannot continue. | P2 | Negative, Boundary | Yes |
| TC-SD-014 | FR-007, FR-008 | SD-CHK-005 — Valid checkout information | Verify non-empty checkout information advances to overview | User is signed in, one or more products are in the cart, and checkout information is displayed. | 1. Enter the three non-empty values from the mapped entry in [test-data.md](./test-data.md) in their corresponding fields.<br>2. Continue checkout. | The order overview is displayed with selected product lines and item total, tax, and total. | P1 | Positive | Yes |
| TC-SD-015 | FR-008 | SD-CHK-006 — Overview matches cart | Verify overview product details and summary fields | User has reached the order overview after selecting products and entering checkout information. | 1. Compare each overview product line with the recorded cart details.<br>2. Inspect the order summary for item total, tax, and total. | Product names, quantities, and displayed prices match the cart. Item total, tax, and total are present. No tax rate or formula is asserted. | P1 | Positive | Yes |
| TC-SD-016 | FR-009 | SD-ORDER-001 — Finish order | Verify order confirmation and empty cart | User is on the order overview with selected products and completed checkout information. | 1. Finish the order.<br>2. Inspect the resulting confirmation page.<br>3. Inspect the cart indicator. | A successful order confirmation is displayed and the cart is empty. | P1 | Positive | Yes |
| TC-SD-017 | FR-001 through FR-009, FR-011 | SD-CROSS-001 — Successful journey across browsers | Verify the successful order journey on all supported desktop browsers | Chromium, Firefox, and WebKit are available; a clean session and approved standard demo account profile are available for each run. | 1. Start a clean session in desktop Chromium, complete the successful flow from sign-in through order confirmation, and record the result.<br>2. Repeat the same flow in desktop Firefox with a clean session.<br>3. Repeat the same flow in desktop WebKit with a clean session. | The successful journey reaches confirmation and leaves the cart empty in each browser. Record each browser outcome separately; any failure is linked to its browser and run. | P1 | Positive, Cross-browser, Regression | Yes |
| TC-SD-018 | FR-007, FR-010 | SD-CHK-007 — Progressive checkout validation | Verify required-field errors through progressive checkout submissions | User is signed in, a product is in the cart, and the checkout information page is displayed. | 1. Leave all three fields empty and continue.<br>2. Set only first name to the approved value in [test-data.md](./test-data.md); leave last name and zip/postal code empty, then continue.<br>3. Set first and last names to the approved values; leave zip/postal code empty, then continue.<br>4. Set first name, last name, and zip/postal code to the approved values, then continue. | The first submission identifies first name as missing; the second identifies last name; the third identifies zip/postal code. Checkout remains blocked at each incomplete submission. The complete submission produces no required-field error. | P2 | Negative, Positive, Boundary | Yes |

## Scope and Coverage Notes

- This table covers the 18 approved scenario IDs and all finalized requirements
  FR-001 through FR-011.
- Product removal is not included because it is not defined by an approved functional
  requirement.
- Test-data values and missing data prerequisites are maintained in
  [test-data.md](./test-data.md).
- Empty login fields, postal-code format/length rules, and tax calculation rules are
  not asserted because the specification defines no expected behavior for them.
- No Playwright scripts are included.

### TC-NEW-001 – Verify customer rating sorting (highest to lowest)

**Requirement ID:** FR-004

**Test Type:** Functional Testing

**Priority:** High

**Precondition:** Product listing contains products with different customer ratings.

| Step | Test Action | Expected Result |
|---|---|---|
| 1 | Open the product listing page. | Product listing should be displayed. |
| 2 | Open the sorting dropdown. | Available sorting options should be displayed. |
| 3 | Select Customer Rating (high to low). | Products should be sorted by rating in descending order. |
| 4 | Verify the displayed product ratings. | Highest-rated products should appear first, followed by lower-rated products. |

**Test Status:** Executed successfully in the local demo using Playwright.

**Automation Candidate:** Yes

**Automation File:** `tests/e2e/rating-sort.spec.ts`

**Note:** This test is demonstrated using the local rating-sort application, not the actual SauceDemo website.