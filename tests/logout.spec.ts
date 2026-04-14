import { test } from '../fixtures/test';
import { expect } from '../fixtures/test';

test('logs out successfully from the inventory page', async ({
  loginAs,
  inventoryPage,
  page,
}) => {
  await loginAs();

  await inventoryPage.logout();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByTestId('login-button')).toBeVisible();
});
