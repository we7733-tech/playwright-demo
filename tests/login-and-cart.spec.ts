import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test('正向測試：會員登入並加入兩件商品至購物車', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory\.html/);

  await inventoryPage.addProduct('sauce-labs-bike-light');
  await inventoryPage.addProduct('sauce-labs-bolt-t-shirt');

  await expect(inventoryPage.cartBadge).toHaveText('2');
});

test('逆向測試：密碼錯誤時顯示 Epic sadface 錯誤提示', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong_password');

  await expect(loginPage.errorMessage).toContainText('Epic sadface');
});

test('逆向測試：帳號留白時提示 Username is required', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('', 'secret_sauce');

  await expect(loginPage.errorMessage).toContainText('Username is required');
});

test('逆向測試：鎖定帳號登入時顯示帳號已鎖定', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');

  await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
});
