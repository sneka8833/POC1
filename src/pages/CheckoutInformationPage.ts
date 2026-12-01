import { expect, type Locator, type Page } from '@playwright/test';

export interface CheckoutInformation {
  readonly firstName: string;
  readonly lastName: string;
  readonly postalCode: string;
}

export class CheckoutInformationPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;

  private readonly validationError: Locator;

  constructor(page: Page) {
    this.firstNameInput = page.getByRole('textbox', {
      name: 'First Name',
      exact: true,
    });

    this.lastNameInput = page.getByRole('textbox', {
      name: 'Last Name',
      exact: true,
    });

    this.postalCodeInput = page.getByRole('textbox', {
      name: 'Zip/Postal Code',
      exact: true,
    });

    this.continueButton = page.getByRole('button', {
      name: 'Continue',
      exact: true,
    });

    this.cancelButton = page.getByRole('button', {
      name: 'Cancel',
      exact: true,
    });

    this.validationError = page.getByRole('alert');
  }

  async enterCheckoutInformation(
    information: CheckoutInformation,
  ): Promise<void> {
    await this.firstNameInput.fill(information.firstName);
    await expect(this.firstNameInput).toHaveValue(information.firstName);

    await this.lastNameInput.fill(information.lastName);
    await expect(this.lastNameInput).toHaveValue(information.lastName);

    await this.postalCodeInput.fill(information.postalCode);
    await expect(this.postalCodeInput).toHaveValue(information.postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async getValidationErrorMessage(): Promise<string> {
    await this.validationError.waitFor({ state: 'visible' });
    return (await this.validationError.innerText()).trim();
  }
}
