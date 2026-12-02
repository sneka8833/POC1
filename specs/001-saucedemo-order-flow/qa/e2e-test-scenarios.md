# SauceDemo End-to-End Test Scenarios

**Feature**: [SauceDemo Order Flow](../spec.md)
**Plan**: [Implementation Plan](../plan.md)
**Created**: 2026-11-30
**Scope**: The 18 approved scenarios are defined for desktop Chromium, Firefox, and WebKit.
All implemented and executable scenarios run across all three browser projects.
SD-LOGIN-003 (locked-out account) remains skipped until an approved test fixture is available.
The proposed product-removal scenarios are unapproved and excluded from execution.
No automation scripts are included.

## Test Data and Execution Notes

- Use the approved public demo account profile for valid sign-in and the published
  locked-out profile for the locked-account case. Keep credential values outside this
  document, source control, and test evidence.
- Use a clean browser context per scenario and synthetic checkout data only.
- Compare prices and products with the current inventory; do not hard-code catalog
  size, product order for equal sort keys, tax rate, or tax calculation rules.
- Priority P1 covers the primary order flow; P2 covers supporting sort, cart, and
  validation coverage.

## Functional Requirement Coverage

| Functional requirement | Scenario IDs |
|---|---|
| FR-001 | SD-LOGIN-001 |
| FR-002 | SD-LOGIN-001, SD-LOGIN-002, SD-LOGIN-003 |
| FR-003 | SD-CAT-001 |
| FR-004 | SD-CAT-002, SD-CAT-003, SD-CAT-004 |
| FR-005 | SD-CART-001, SD-CART-002 |
| FR-006 | SD-CART-001, SD-CART-002 |
| FR-007 | SD-CHK-001 through SD-CHK-005, SD-CHK-007 |
| FR-008 | SD-CHK-005, SD-CHK-006 |
| FR-009 | SD-ORDER-001 |
| FR-010 | SD-LOGIN-002, SD-LOGIN-003, SD-CHK-001 through SD-CHK-004, SD-CHK-007 |
| FR-011 | SD-CROSS-001 |

Every approved functional requirement, FR-001 through FR-011, maps to at least one
scenario below.

## Scenario Catalog

| Scenario ID | Requirement ID | Scenario description | Test type | Priority | Expected outcome |
|---|---|---|---|---|---|
| SD-LOGIN-001 | FR-001, FR-002 | From a clean session, submit the valid standard demo account credentials on the login form. | Positive | P1 | The user is authenticated and the product listing is displayed. |
| SD-LOGIN-002 | FR-002, FR-010 | Submit the standard demo username with an incorrect password. | Negative | P1 | A sign-in error is visible; the user remains unauthenticated and does not reach the product listing. |
| SD-LOGIN-003 | FR-002, FR-010 | Submit the published locked-out demo account credentials. | Negative | P1 | A sign-in error identifies the locked-out condition; the user remains unauthenticated and does not reach the product listing. |
| SD-CAT-001 | FR-003 | After valid sign-in, inspect the available product listing. | Positive | P1 | Each displayed product has a name, displayed price, and add-to-cart action. Do not assert a fixed catalog count. |
| SD-CAT-002 | FR-004 | Select each available sort option: name ascending, name descending, price ascending, and price descending. | Positive | P2 | The visible products follow the selected key and direction. Equal-key items may appear in either relative order. |
| SD-CAT-003 | FR-004 | Check the first and last products under ascending and descending price sorts. | Boundary | P2 | Ascending order places the lowest displayed price before the highest; descending order reverses those endpoints. |
| SD-CAT-004 | FR-004 | Check products that have equal displayed prices in each price sort direction. | Boundary | P2 | Products remain grouped consistently with their equal price values; no fixed relative order is required within a tie. |
| SD-CART-001 | FR-005, FR-006 | Add one available product once and open the cart. | Positive, Boundary | P1 | The cart indicator reflects one selected product; one cart line shows the selected name and price with quantity one. |
| SD-CART-002 | FR-005, FR-006 | Add two distinct available products once each and open the cart. | Positive | P1 | The cart indicator reflects two products; exactly those two lines appear, each with quantity one and the name and price shown in the listing. |
| SD-CART-003 | Proposed FR-012; not in approved spec | With two distinct products in the cart, remove one selected product. | Positive, Boundary | P2 | **Proposed expected outcome, pending specification approval:** the removed line is absent, the other line and its details remain unchanged, and the cart indicator reflects one remaining product. |
| SD-CART-004 | Proposed FR-012; not in approved spec | With one product in the cart, remove the final product. | Boundary | P2 | **Proposed expected outcome, pending specification approval:** no product lines remain and the cart indicator represents an empty cart. Exact empty-state wording is not specified. |
| SD-CHK-001 | FR-007, FR-010 | Reach checkout information with a cart item; leave first name empty while supplying last name and zip/postal code; continue. | Negative, Boundary | P2 | A required-field error identifies first name, the user remains on checkout information, and checkout does not advance. |
| SD-CHK-002 | FR-007, FR-010 | Reach checkout information with a cart item; supply first name and zip/postal code but leave last name empty; continue. | Negative, Boundary | P2 | A required-field error identifies last name, the user remains on checkout information, and checkout does not advance. |
| SD-CHK-003 | FR-007, FR-010 | Reach checkout information with a cart item; supply first and last names but leave zip/postal code empty; continue. | Negative, Boundary | P2 | A required-field error identifies zip/postal code, the user remains on checkout information, and checkout does not advance. |
| SD-CHK-004 | FR-007, FR-010 | Reach checkout information and submit with all three required fields empty. | Negative, Boundary | P2 | The first missing-field error identifies first name, matching the specified validation order; the user remains on checkout information. |
| SD-CHK-005 | FR-007, FR-008 | Supply non-empty first name, last name, and zip/postal code for a cart containing selected products; continue. | Positive | P1 | Checkout advances to the order overview, which shows the selected product lines and item total, tax, and total. |
| SD-CHK-006 | FR-008 | Compare the order overview with the products and prices selected in the cart. | Positive | P1 | Product names, quantities, and displayed prices match the cart; item total, tax, and total are present. Do not assert an unspecified tax rate or formula. |
| SD-CHK-007 | FR-007, FR-010 | On checkout information, submit with all fields empty, then with only first name, then with first and last names, and finally with all three fields populated. | Negative, Positive, Boundary | P2 | The first three attempts show errors identifying first name, last name, then zip/postal code, and checkout remains blocked at each incomplete submission. The complete submission shows no required-field error. |
| SD-ORDER-001 | FR-009 | From the order overview, finish the order. | Positive | P1 | A successful order confirmation is displayed and the cart is empty. |
| SD-CROSS-001 | FR-001 through FR-009, FR-011 | Run the complete successful journey from valid sign-in through order confirmation in desktop Chromium, Firefox, and WebKit. | Cross-browser, Regression | P1 | The complete successful journey passes separately on Chromium, Firefox, and WebKit; record each browser result separately. |

## Scope Gap: Product Removal

The approved specification covers adding products and verifying cart contents but does
not define product removal. SD-CART-003 and SD-CART-004 are included because removal
was requested for this scenario set. Their proposed requirement identifier and expected
outcomes are not approved application behavior. Before treating them as acceptance
criteria, add an approved functional requirement (proposed FR-012) to [spec.md](../spec.md)
that defines single-item removal, last-item removal, and cart-indicator behavior.

## Coverage Notes

- Login negative coverage uses the locked-out demo account and a mismatched password,
  as specified. Empty-credential behavior is not asserted because it is not defined by
  the specification.
- Checkout boundary coverage exercises each required field missing individually, all
  required fields missing together, and the progressive submission sequence in
  SD-CHK-007. No postal-code format, character, or length rule is asserted.
- All implemented and executable approved scenarios run on desktop Chromium, Firefox, and WebKit.
  SD-LOGIN-003 remains skipped until an approved locked-out account fixture is available;
  skipped tests must be reported separately and never counted as passed.
- These are test scenarios only; no Playwright scripts or implementation files are
  generated.

### SD-CAT-NEW-001 – Sort products by customer rating (highest to lowest)

**Requirement:** FR-004

**Scenario:** Verify that the product listing supports sorting by customer rating in descending order.

**Precondition:** The product listing contains products with different customer ratings.

**Test Steps:**
1. Open the product listing.
2. Select Customer Rating (high to low) from the sorting dropdown.
3. Observe the displayed product order.

**Expected Result:**
- The product listing must be sorted by customer rating from highest to lowest.
- Products with higher ratings must appear before products with lower ratings.

**Automation Status:** Automated in the local rating-sort demo using Playwright.

**Test File:** `tests/e2e/rating-sort.spec.ts`