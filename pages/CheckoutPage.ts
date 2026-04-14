import { expect, type Locator, type Page } from '@playwright/test';

type CheckoutInformation = {
  firstName?: string;
  lastName?: string;
  postalCode?: string;
};

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;
  readonly summaryContainer: Locator;
  readonly completeContainer: Locator;
  readonly completeHeader: Locator;
  readonly cartItemName: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.cancelButton = page.getByTestId('cancel');
    this.errorMessage = page.getByTestId('error');
    this.summaryContainer = page.getByTestId('checkout-summary-container');
    this.completeContainer = page.getByTestId('checkout-complete-container');
    this.completeHeader = page.getByTestId('complete-header');
    this.cartItemName = page.getByTestId('inventory-item-name');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
  }

  async fillInformation({
    firstName,
    lastName,
    postalCode,
  }: CheckoutInformation): Promise<void> {
    if (firstName !== undefined) {
      await this.firstNameInput.fill(firstName);
    }

    if (lastName !== undefined) {
      await this.lastNameInput.fill(lastName);
    }

    if (postalCode !== undefined) {
      await this.postalCodeInput.fill(postalCode);
    }
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async expectOverviewLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(this.summaryContainer).toBeVisible();
  }

  async expectComplete(): Promise<void> {
    await expect(this.page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(this.completeContainer).toBeVisible();
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}
