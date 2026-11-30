# SauceDemo Test Data

**Specification**: [spec.md](../spec.md)
**Test cases**: [test-cases.md](./test-cases.md)
**Created**: 2026-11-30

## Data Handling

- Use only public demo account profiles and synthetic checkout information.
- The specification prohibits retaining passwords in project files or test evidence.
  The current login page displays the accepted usernames and shared password, but this
  document intentionally does not duplicate the password. Retrieve it securely from
  the application or an approved secure test-data source at execution time.
- Do not use real personal, payment, or shipping data. Do not add made-up values to
  fill the missing first-name or last-name examples; obtain approved synthetic values
  before executing cases that require them.
- Product names, prices, and matching conditions are selected from the current product
  listing at runtime. Do not hard-code values or assume a fixed catalog.

## Reusable Data Entries

| Data ID | Data entry | Confirmed value or selection rule | Related Test Case IDs | Status and notes |
|---|---|---|---|---|
| TD-LOGIN-001 | Standard demo account username | `standard_user` | TC-SD-001, TC-SD-002, TC-SD-004 through TC-SD-018 | Confirmed on the current SauceDemo login page. Retrieve the accepted password at runtime; do not store it here. |
| TD-LOGIN-002 | Locked-out demo account username | `locked_out_user` | TC-SD-003 | Confirmed on the current SauceDemo login page. Retrieve the accepted password at runtime; do not store it here. |
| TD-LOGIN-003 | Password for published demo accounts | Shared accepted password displayed on the current SauceDemo login page; value intentionally not copied here | TC-SD-001, TC-SD-003, TC-SD-004 through TC-SD-018 | Confirmed to be shared by the public demo accounts. **Open prerequisite**: retrieve securely from the application or an approved secure source at execution time; never store it in project files or test evidence. |
| TD-LOGIN-004 | Incorrect password for standard username | A non-empty value that is not the accepted password | TC-SD-002 | The exact negative value is not maintained here because password values must not be retained in project artifacts. Use a disposable value during execution and exclude it from logs/evidence. |
| TD-PRODUCT-001 | One product for single-item cart | Select any one currently available product; record its displayed name and price during the run | TC-SD-004 through TC-SD-009, TC-SD-014 through TC-SD-018 | Dynamic application data. No fixed product or price is specified. |
| TD-PRODUCT-002 | Two distinct products | Select any two different currently available products; record their displayed names and prices during the run | TC-SD-005, TC-SD-008, TC-SD-009, TC-SD-014 through TC-SD-017 | Dynamic application data. Do not assume particular product names, prices, or catalog size. |
| TD-PRODUCT-003 | Price-sort endpoints | Derive the minimum and maximum displayed prices from the current listing | TC-SD-005, TC-SD-006 | Dynamic application data. |
| TD-PRODUCT-004 | Equal-price products | Identify two or more currently listed products with the same displayed price | TC-SD-005, TC-SD-007 | Missing prerequisite if no matching pair exists in the current listing; mark TC-SD-007 blocked or not applicable rather than inventing catalog data. |
| TD-CHECKOUT-001 | Accepted zip/postal code example | `12345` | TC-SD-010, TC-SD-011, TC-SD-014, TC-SD-017, TC-SD-018 | Confirmed in the specification as an observed accepted example. No additional format or length rule is defined. |
| TD-CHECKOUT-002 | Synthetic first name | Non-empty synthetic value, to be supplied from an approved test-data source | TC-SD-011, TC-SD-012, TC-SD-014, TC-SD-017, TC-SD-018 | **Missing prerequisite**: the specification does not provide a confirmed example value. Do not invent one. |
| TD-CHECKOUT-003 | Synthetic last name | Non-empty synthetic value, to be supplied from an approved test-data source | TC-SD-010, TC-SD-012, TC-SD-014, TC-SD-017, TC-SD-018 | **Missing prerequisite**: the specification does not provide a confirmed example value. Do not invent one. |
| TD-CHECKOUT-004 | Checkout field combinations | TC-SD-010: first name empty; TC-SD-011: last name empty; TC-SD-012: zip/postal code empty; TC-SD-013: all three fields empty; TC-SD-018: all fields empty, then first name only, then first and last names, then all three fields populated | TC-SD-010 through TC-SD-013, TC-SD-018 | Test conditions are specified in FR-007 and the approved clarification. Non-empty names and the accepted postal-code example above are required where applicable; no name values are invented. |
| TD-BROWSER-001 | Supported desktop browser engines | Chromium, Firefox, WebKit | TC-SD-017 | Confirmed in FR-011. Exact browser versions are not specified; record the versions used during execution. |
| TD-SESSION-001 | Clean signed-out session and empty cart | User is signed out and no products are selected | TC-SD-001 through TC-SD-014, TC-SD-017, TC-SD-018 | Required by case preconditions. **Open prerequisites**: confirm the environment-specific setup procedure for a clean signed-out session and separately confirm how to establish an empty cart before execution. Neither setup procedure is confirmed. |

## Missing Test-Data Prerequisites

- Obtain approved non-empty synthetic first-name and last-name values for checkout
  cases, including TC-SD-018. Both values are pending; no specific values are
  established in the specification, so do not invent them.
- Confirm how to establish a clean signed-out session before execution.
- Confirm separately how to establish an empty cart before execution.
- Retrieve the shared public demo password securely from the application or an approved
  secure source at execution time. Do not copy it into this file, source control, or
  test evidence.
- Confirm that the current product listing contains two equal-price products before
  running TC-SD-007. If it does not, report the case as blocked or not applicable.
- Record installed browser versions for the cross-browser run; the specification
  names the browser engines but not their versions.
