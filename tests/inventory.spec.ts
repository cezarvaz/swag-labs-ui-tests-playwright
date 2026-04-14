import { expect, test } from '../fixtures/test';

test.describe('Inventory and cart flows', () => {
  test.beforeEach(async ({ loginAs }) => {
    await loginAs();
  });

  test('sorts products by price from low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.getVisiblePrices();
    const sortedPrices = [...prices].sort((first, second) => first - second);

    expect(prices).toEqual(sortedPrices);
  });

  test('sorts products by name from z to a', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');

    const names = await inventoryPage.getVisibleNames();
    const sortedNames = [...names].sort((first, second) =>
      second.localeCompare(first),
    );

    expect(names).toEqual(sortedNames);
  });

  test('adds and removes a product from the cart on the inventory page', async ({
    inventoryPage,
  }) => {
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeBackpackFromCart();
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('adds a product to the cart and shows it in the cart page', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();

    await cartPage.expectLoaded();
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItems).toHaveText(['Sauce Labs Backpack']);
  });

  test('keeps cart state after page reload', async ({ inventoryPage }) => {
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.reload();
    await inventoryPage.expectLoaded();

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('opens the product details page and navigates back to inventory', async ({
    inventoryPage,
    page,
  }) => {
    await inventoryPage.openBackpackDetails();

    await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText(
      'Sauce Labs Backpack',
    );
    await expect(page.getByTestId('inventory-item-desc')).toContainText(
      'carry.allTheThings()',
    );

    await inventoryPage.goBackToProducts();
    await inventoryPage.expectLoaded();
  });
});
