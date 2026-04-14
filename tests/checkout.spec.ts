import { expect, test } from '../fixtures/test';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginAs, inventoryPage, cartPage, checkoutPage }) => {
    await loginAs();
    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    await cartPage.proceedToCheckout();
    await expect(checkoutPage.firstNameInput).toBeVisible();
  });

  test('shows an error when first name is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation({
      lastName: 'Vaz',
      postalCode: '01001-000',
    });
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage).toHaveText(
      'Error: First Name is required',
    );
  });

  test('shows an error when last name is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation({
      firstName: 'Cezar',
      postalCode: '01001-000',
    });
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage).toHaveText(
      'Error: Last Name is required',
    );
  });

  test('shows an error when postal code is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation({
      firstName: 'Cezar',
      lastName: 'Vaz',
    });
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage).toHaveText(
      'Error: Postal Code is required',
    );
  });

  test('completes checkout successfully', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation({
      firstName: 'Cezar',
      lastName: 'Vaz',
      postalCode: '01001-000',
    });
    await checkoutPage.continue();

    await checkoutPage.expectOverviewLoaded();
    await expect(checkoutPage.cartItemName).toHaveCount(1);
    await expect(checkoutPage.cartItemName).toHaveText(['Sauce Labs Backpack']);
    await expect(checkoutPage.subtotalLabel).toContainText('$29.99');
    await expect(checkoutPage.taxLabel).toBeVisible();
    await expect(checkoutPage.totalLabel).toBeVisible();

    await checkoutPage.finish();
    await checkoutPage.expectComplete();
  });

  test('returns to the cart when checkout is cancelled', async ({
    cartPage,
    checkoutPage,
  }) => {
    await checkoutPage.cancel();

    await cartPage.expectLoaded();
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItems).toHaveText(['Sauce Labs Backpack']);
  });
});
