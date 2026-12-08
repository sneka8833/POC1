# Feature Specification: SauceDemo Order Flow

**Feature Branch**: `001-saucedemo-order-flow`

**Created**: 2026-11-30

**Status**: Ready for Planning

**Input**: User description: "Create a detailed feature specification for end-to-end testing of SauceDemo, including login, product browsing and sorting, cart, checkout, order completion and confirmation."

## Clarifications

### Session 2026-11-30

- Q: Should only the successful purchase journey run across Chromium, Firefox, and WebKit while the other scenarios run on Chromium, or should every in-scope scenario run on all three browsers? → A: Run the complete successful purchase journey on all three browsers and the remaining scenarios on Chromium.
- Q: Which checkout-validation submissions should the approved scenarios require: all fields empty plus each single-field omission with the other two populated, or a progressive sequence that starts empty and then fills first name followed by last name? → A: Include both sets of submissions: the progressive sequence and each required field omitted individually while the other two fields are populated.

### Session 2026-12-01

- Q: Should the expanded automation coverage continue to run only selected scenarios across Chromium, Firefox, and WebKit, or should all implemented and executable in-scope scenarios run across all three browsers? → A: Run all implemented and executable in-scope scenarios across desktop Chromium, Firefox, and WebKit. Keep the locked-out account scenario skipped until an approved test account fixture is available, and report skipped tests separately from passed tests.
## User Scenarios & Testing *(mandatory)*

### User Story 1 - Complete an Order (Priority: P1)

As a demo shopper, I want to sign in, select products, provide checkout information, and
complete an order so I can verify the full purchase journey.

**Why this priority**: This is the primary journey requested and validates the complete
path from login through order confirmation.

**Independent Test**: Start with a clean demo session and the designated valid demo
account, then complete checkout with two distinct products and verify the confirmation
on each supported desktop browser.

**Acceptance Scenarios**:

1. **Given** a clean session and valid standard demo account, **When** the user signs in,
   **Then** the product listing is displayed. (FR-001, FR-002)
2. **Given** the product listing, **When** the user sorts by price low to high, adds two
   distinct products once each, and opens the cart, **Then** the cart shows those two
   products, each with quantity one and the same displayed name and price as the listing.
   (FR-003, FR-004, FR-005, FR-006)
3. **Given** the cart with the selected products, **When** the user provides non-empty
   first name, last name, and zip/postal code and continues, **Then** checkout overview
   shows the same products and a price summary containing item total, tax, and total.
   (FR-007, FR-008)
4. **Given** the order overview, **When** the user finishes the order, **Then** a
   successful order confirmation is displayed and the cart is empty. (FR-009)
5. **Given** a clean session in each supported desktop browser, **When** the user
   completes the full purchase journey, **Then** all expected user-visible outcomes pass
   in Chromium, Firefox, and WebKit. (FR-011)

---

### User Story 2 - Browse, Sort, and Reconcile Cart (Priority: P2)

As a shopper, I want to sort the available products and verify my selections in the cart
so I can find products and confirm what I intend to order.

**Why this priority**: Sorting and cart verification are explicit steps in the requested
journey and can be validated independently of checkout.

**Independent Test**: Sign in, exercise every displayed sort option, add two distinct
products, and compare the cart lines with the selected products.

**Acceptance Scenarios**:

1. **Given** the product listing, **When** the user selects each displayed sort option,
   **Then** the products are ordered by the selected name or price key in the selected
   direction. Equal-priced products are not required to have a particular relative order.
   (FR-003, FR-004)
2. **Given** the product listing, **When** the user adds two distinct products once each
   and opens the cart, **Then** the cart badge and cart lines reflect two selected
   products, with each line's name, quantity, and price matching the listing.
   (FR-005, FR-006)

---

### User Story 3 - Receive Clear Validation for Rejected Input (Priority: P2)

As a shopper entering invalid sign-in or checkout data, I want an error that identifies
the problem so I can understand why the journey cannot continue.

**Why this priority**: Rejection behavior is necessary to verify the app does not proceed
with a locked account or incomplete checkout information.

**Independent Test**: Attempt sign-in with a locked account and submit checkout
information with required fields missing one at a time.

**Acceptance Scenarios**:

1. **Given** the login page, **When** the user signs in with the published locked-out
   demo account, **Then** the user remains unauthenticated and an error identifies the
   locked account. (FR-002, FR-010)
2. **Given** the login page, **When** a valid username is paired with an incorrect
   password, **Then** the user remains on the login page and a sign-in error is shown.
   (FR-002, FR-010)
3. **Given** the checkout information page, **When** the user submits with all fields
   empty, then with only first name present, and then with only first and last names
   present, and separately submits with each required field missing while the other two
   are populated, **Then** each attempt is blocked with an error identifying the first
   missing required field. (FR-007, FR-010)

### Edge Cases

- Check the lowest and highest displayed prices under price sorting, and check products
  with equal displayed prices without requiring an order among ties.
- Check cart reconciliation with both one selected product and two distinct selected
  products; each chosen line must match the listing.
- Check checkout with all required fields missing and with each required field missing
  individually while the other two are populated.
- Confirm failed sign-in and incomplete checkout do not advance to the next journey
  stage.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The application MUST provide a login form with username and password
  inputs and a login action.
- **FR-002**: A valid standard demo account MUST reach the product listing. A locked-out
  account or a valid username paired with an incorrect password MUST remain
  unauthenticated and display a sign-in error.
- **FR-003**: The product listing MUST expose each available product's name, displayed
  price, and an action to add that product to the cart.
- **FR-004**: The product listing MUST support the displayed sort choices:
  name ascending, name descending, price ascending, price descending, and
  customer rating descending. The resulting order MUST match the selected
  key and direction; equal-key items may appear in either order.
- **FR-005**: A shopper MUST be able to add selected products to the cart. For the
  distinct products selected in this specification, the cart indicator MUST reflect the
  number of selected products.
- **FR-006**: The cart MUST show the selected product names, quantities, and displayed
  prices. Each selected product MUST appear once with quantity one when it was added
  once.
- **FR-007**: Checkout information MUST include first name, last name, and zip/postal
  code. Each field MUST be required. When multiple fields are empty, validation MUST
  identify the first missing field in this order: first name, last name, then postal
  code. Submission MUST not advance while a required field is missing.
- **FR-008**: With all required checkout fields populated, the user MUST be able to
  reach an order overview. The overview MUST show the selected product lines and a
  summary containing item total, tax, and total.
- **FR-009**: Finishing the order MUST display a successful order confirmation and leave
  the cart empty.
- **FR-010**: Rejected sign-in and checkout submissions MUST display a user-visible
  error and MUST not advance the user to the next journey stage.
- **FR-011**: All implemented and executable in-scope positive, negative, and boundary
  scenarios MUST run on desktop Chromium, Firefox, and WebKit. The locked-out account
  scenario remains skipped until an approved locked-out account fixture is available.
  Data-dependent scenarios that have no applicable test data must be reported as skipped,
  not passed. Mobile viewport coverage is out of scope.

### Positive Scenarios

- Sign in with the published standard demo account and reach the product listing.
- Exercise all four displayed sort choices and verify their direction.
- Add two distinct products, verify their cart details, provide all checkout fields,
  review the order, finish it, and verify confirmation.
- Complete the full successful journey on desktop Chromium, Firefox, and WebKit.

### Negative Scenarios

- Attempt sign-in with the published locked-out account.
- Attempt sign-in with the standard demo username and an incorrect password.
- Attempt checkout with all required fields empty, then with only first name present,
  then with first and last names present; also submit with each required field missing
  individually while the other two fields are populated.
- For each rejected submission, verify an error is visible and the journey does not
  advance.

### Boundary Conditions

- Test the minimum and maximum displayed prices and equal-priced products in sort
  results.
- Verify the cart with one selected product and with two distinct selected products.
- Verify validation when all required fields are empty and when exactly one required
  field is missing.
- Use non-empty checkout values, including the observed accepted example `12345` for
  zip/postal code. No additional format or length boundary is specified.

### Validation Rules

- The required checkout fields are first name, last name, and zip/postal code.
- If multiple checkout fields are empty, the first reported required field is first
  name, then last name, then zip/postal code.
- A non-empty zip/postal code such as `12345` is accepted by the observed demo flow.
  Further postal-code format, character, and length rules are not established here.
- Product order is checked against the selected sort key and direction. Relative order
  for equal values is not constrained.

### Error Handling

- A locked account and a mismatched username/password pair MUST produce a visible
  sign-in error and leave the user unauthenticated.
- Missing checkout information MUST produce a visible required-field error and keep
  the user on the checkout information step.
- Error assertions MUST check the meaning of the error and the blocked progression;
  wording is only fixed where the user-facing message is part of an agreed requirement.

### Security Considerations

- Use only the public demo accounts and synthetic checkout data; do not enter real
  customer, payment, or personal information.
- Do not commit credentials or include passwords in reports, screenshots, or other
  retained test evidence.
- This specification covers the demo purchase journey only. It does not assert payment
  processing, production security controls, or security certification.

### Key Entities *(include if data involved)*

- **Demo account**: A published demo identity used to enter the application, including
  standard and locked-out account states.
- **Product**: An available catalog item with a name and displayed price.
- **Cart line**: A selected product and its quantity and displayed price.
- **Checkout information**: First name, last name, and zip/postal code supplied before
  order review.
- **Order summary**: Selected cart lines and the displayed item total, tax, and total.
- **Order confirmation**: The success state displayed after the user finishes an order.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A test run observes all 8 requested journey milestones: login, product
  listing, sorting, add to cart, cart verification, checkout information, order
  completion, and order confirmation.
- **SC-002**: 100% of in-scope positive and negative acceptance scenarios produce their
  stated outcomes in five consecutive clean demo runs.
- **SC-003**: The cart and order overview have zero mismatches against the selected
  product names, quantities, and displayed prices.
- **SC-004**: Every rejected sign-in or incomplete checkout scenario displays an error
  and has zero progression to the next journey stage.
- **SC-005**: The full successful journey passes on all 3 supported desktop browsers:
  Chromium, Firefox, and WebKit.

## Assumptions

- The target is the public SauceDemo application at `https://www.saucedemo.com/` as
  observed on 2026-11-30; its content and behavior may change, so the baseline must be
  reconfirmed before test implementation.
- The standard demo account is used for the successful purchase path. The published
  locked-out demo account and a mismatched password are used for negative sign-in tests.
- Two distinct available products, each added once, are sufficient to exercise the
  requested multi-product journey. A one-product cart is included as a boundary case.
- A clean session and synthetic non-empty checkout values are available for each run.
  The demo order does not represent a real payment or shipment.
- The confirmed browser matrix is desktop Chromium, Firefox, and WebKit. Mobile
  viewport coverage is out of scope.
