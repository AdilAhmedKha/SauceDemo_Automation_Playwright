const { test, expect } = require('@playwright/test');

test('User can login, add product to cart, verify it, and logout', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await expect(page).toHaveURL(/inventory.html/);

  const productName = await page.locator('.inventory_item_name').first().innerText();
  await page.locator('button[id^="add-to-cart"]').first().click();

  await page.click('.shopping_cart_link');

  const cartProductName = await page.locator('.inventory_item_name').innerText();
  expect(cartProductName).toBe(productName);

  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');

  await expect(page).toHaveURL('https://www.saucedemo.com/');
});
