# SauceDemo Requirement Traceability Matrix

**Specification**: [spec.md](../spec.md)
**Scenarios**: [e2e-test-scenarios.md](./e2e-test-scenarios.md)
**Test cases**: [test-cases.md](./test-cases.md)
**Test data**: [test-data.md](./test-data.md)
**Scope**: Functional requirements FR-001 through FR-011, including the customer-rating sorting requirement added to FR-004. Unapproved
product-removal scenarios are excluded because they have no finalized requirement.

## Requirement Traceability

| Requirement ID | Requirement Description | Test Scenario IDs | Test Case IDs | Coverage Status | Remarks |
|---|---|---|---|---|---|
| FR-001 | The application provides a login form with username and password inputs and a login action. | SD-LOGIN-001, SD-CROSS-001 | TC-SD-001, TC-SD-017 | Covered | Login controls are checked in TC-SD-001; TC-SD-017 includes the full journey across supported browsers. |
| FR-002 | A valid standard demo account reaches the product listing; a locked-out account or valid username with an incorrect password remains unauthenticated and displays a sign-in error. | SD-LOGIN-001, SD-LOGIN-002, SD-LOGIN-003, SD-CROSS-001 | TC-SD-001, TC-SD-002, TC-SD-003, TC-SD-017 | Covered | Credential source and handling are documented in [test-data.md](./test-data.md); passwords are intentionally not stored there. |
| FR-003 | Each available product exposes its name, displayed price, and an action to add it to the cart. | SD-CAT-001, SD-CROSS-001 | TC-SD-004, TC-SD-017 | Covered | Product names and prices are evaluated from the live listing, not fixed test data. |
| FR-004 | The listing supports name ascending/descending, price ascending/descending, and customer rating descending sorts; order follows the selected key and direction, with either relative order allowed for equal keys. | SD-CAT-002, SD-CAT-003, SD-CAT-004, SD-CAT-NEW-001, SD-CROSS-001 | TC-SD-005, TC-SD-006, TC-SD-007, TC-NEW-001, TC-SD-017 | Partially covered | Existing name and price sorting are covered on SauceDemo. Customer rating sorting is automated and passed in the separate local demo; it is not implemented or verified on the actual SauceDemo application. |
| FR-005 | A shopper can add selected products to the cart, and the cart indicator reflects the number of distinct selected products in scope. | SD-CART-001, SD-CART-002, SD-CROSS-001 | TC-SD-008, TC-SD-009, TC-SD-017 | Covered | One- and two-product selections use products chosen from the current catalog. |
| FR-006 | The cart shows selected product names, quantities, and displayed prices; a product added once appears once with quantity one. | SD-CART-001, SD-CART-002, SD-CROSS-001 | TC-SD-008, TC-SD-009, TC-SD-017 | Covered | Cart line values are compared with the corresponding live listing values. |
| FR-007 | Checkout requires first name, last name, and zip/postal code; validation identifies the first empty field in that order and prevents progression while required information is missing. | SD-CHK-001, SD-CHK-002, SD-CHK-003, SD-CHK-004, SD-CHK-005, SD-CHK-007, SD-CROSS-001 | TC-SD-010, TC-SD-011, TC-SD-012, TC-SD-013, TC-SD-014, TC-SD-017, TC-SD-018 | Covered | TC-SD-018 covers the approved progressive sequence and the first-missing-field order. Required non-empty synthetic names remain missing data prerequisites in [test-data.md](./test-data.md). |
| FR-008 | With required checkout information populated, the user reaches an overview showing selected product lines and item total, tax, and total. | SD-CHK-005, SD-CHK-006, SD-CROSS-001 | TC-SD-014, TC-SD-015, TC-SD-017 | Covered | Summary fields are checked without asserting a tax rate or calculation formula. |
| FR-009 | Finishing the order displays a successful confirmation and leaves the cart empty. | SD-ORDER-001, SD-CROSS-001 | TC-SD-016, TC-SD-017 | Covered | The confirmation and empty-cart outcomes are explicitly checked. |
| FR-010 | Rejected sign-in and checkout submissions display a user-visible error and do not advance to the next journey stage. | SD-LOGIN-002, SD-LOGIN-003, SD-CHK-001, SD-CHK-002, SD-CHK-003, SD-CHK-004, SD-CHK-007 | TC-SD-002, TC-SD-003, TC-SD-010, TC-SD-011, TC-SD-012, TC-SD-013, TC-SD-018 | Covered | TC-SD-018 verifies each incomplete progressive submission displays the expected first-missing-field error and remains blocked. Negative sign-in data and checkout companion values remain subject to the prerequisites in [test-data.md](./test-data.md). |
| FR-011 | The successful end-to-end purchase journey is verified on desktop Chromium, Firefox, and WebKit; mobile viewport coverage is out of scope. | SD-CROSS-001 | TC-SD-017 | Covered | Browser engines are identified; exact browser versions are not specified and should be recorded during execution. |

## Coverage Summary

- **Total finalized functional requirements**: 11
- **Fully covered requirements**: 10
- **Partially covered requirements**: 1 (FR-004)
- **Uncovered requirements**: 0

All finalized functional requirements, FR-001 through FR-011, have at least one
scenario and one test case mapped. No uncovered functional requirements were found.

Coverage status indicates test-design traceability only; it does not represent test
execution results. No test cases are marked Passed or Failed.

FR-004 is partially covered because the new rating-sort behaviour has only been
demonstrated in the local demo application, not in the actual SauceDemo application.