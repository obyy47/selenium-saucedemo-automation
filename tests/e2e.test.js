const assert = require('node:assert/strict');
const InventoryPage = require('../pages/InventoryPage');
const LoginPage = require('../pages/LoginPage');
const { journeyCustomer, products, routes } = require('../data/testData');
const { observeOutcome, scenario, signIn, url } = require('./support');
const { openCart, openInformation, finishPurchase } = require('./checkout-flow');

describe('End-to-End', function () {
  scenario(27, 'standard_user menyelesaikan Login, Checkout dua produk, dan Logout',
    'Dua produk tampil pada pesanan dengan total $43.18, Checkout selesai, Cart kosong setelah Back Home, dan Logout membuka Login.', async driver => {
      await signIn(driver);
      const items = [products.backpack, products.bikeLight];
      const cart = await openCart(driver, items);
      const checkout = await openInformation(driver, cart);
      const order = await finishPurchase(driver, cart, checkout, journeyCustomer, items, 4318);

      const inventory = new InventoryPage(driver);
      await inventory.openMenu();
      await inventory.logout();
      const actual = await observeOutcome(driver, routes.inventory);
      assert.equal(actual.url, url(routes.login), `Logout: ${JSON.stringify(actual)}`);
      assert.equal(await new LoginPage(driver).formIsDisplayed(), true);
      return `${order} Logout membuka formulir Login.`;
    });
});
