const assert = require('node:assert/strict');
const InventoryPage = require('../pages/InventoryPage');
const LoginPage = require('../pages/LoginPage');
const { routes } = require('../data/testData');
const { observeOutcome, scenario, signIn, url } = require('./support');

describe('Smoke — Logout', function () {
  scenario(22, 'standard_user mengakhiri sesi dari sidebar',
    'Sidebar menampilkan lima opsi di Test Case. Setelah memilih Logout, formulir Login tampil.', async driver => {
      await signIn(driver);
      const inventory = new InventoryPage(driver);
      await inventory.openMenu();
      const items = await inventory.menuOptions();
      assert.deepEqual(items, ['All Items', 'Dynamic Catalog', 'About', 'Logout', 'Reset App State']);
      await inventory.logout();
      const actual = await observeOutcome(driver, routes.inventory);
      assert.equal(actual.url, url(routes.login), `Logout: ${JSON.stringify(actual)}`);
      assert.equal(await new LoginPage(driver).formIsDisplayed(), true);
      return `Sidebar: ${items.join(', ')}. Logout membuka formulir Login.`;
    });
});
