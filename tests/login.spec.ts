import { defaultPassword, lockedOutUser, successfulUsers } from '../test-data/users';
import { expect, test } from '../fixtures/test';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  for (const username of successfulUsers) {
    test(`logs in successfully with ${username}`, async ({ loginPage, inventoryPage }) => {
      await loginPage.login(username, defaultPassword);

      await inventoryPage.expectLoaded();
    });
  }

  test('shows an error for the locked out user', async ({ loginPage }) => {
    await loginPage.login(lockedOutUser, defaultPassword);

    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.',
    );
  });

  test('validates required username', async ({ loginPage }) => {
    await loginPage.fillPassword(defaultPassword);
    await loginPage.submit();

    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Username is required',
    );
  });

  test('validates required password', async ({ loginPage }) => {
    await loginPage.fillUsername('standard_user');
    await loginPage.submit();

    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Password is required',
    );
  });

  test('validates required credentials when both fields are empty', async ({ loginPage }) => {
    await loginPage.submit();

    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Username is required',
    );
  });
});
