import { test as base } from '@playwright/test';

import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { defaultPassword } from '../test-data/users';
import { blockThirdPartyRequests } from '../utils/blockThirdParty';

type TestFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  loginAs: (username?: string, password?: string) => Promise<void>;
};

export const test = base.extend<TestFixtures>({
  page: async ({ page }, use) => {
    await blockThirdPartyRequests(page);
    await use(page);
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  loginAs: async ({ loginPage, inventoryPage }, use) => {
    await use(async (username = 'standard_user', password = defaultPassword) => {
      await loginPage.goto();
      await loginPage.login(username, password);
      await inventoryPage.expectLoaded();
    });
  },
});

export { expect } from '@playwright/test';
