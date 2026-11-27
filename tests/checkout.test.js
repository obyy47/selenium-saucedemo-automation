const assert = require('node:assert/strict');
const { accounts, checkoutCustomer, checkoutFailures, products, routes } = require('../data/testData');
const { observeOutcome, scenario, signIn, url } = require('./support');
const { openCart, openInformation, finishPurchase } = require('./checkout-flow');

describe('Positive Checkout', function () {
  for (const { username, checkout: id } of accounts) {
    scenario(id, `${username} menyelesaikan Checkout dan kembali ke Inventory`,
      'Data valid membuka Overview. Ringkasan pesanan benar, Finish menampilkan konfirmasi, dan Back Home mengembalikan pengguna ke Inventory dengan Cart kosong.',
      async driver => {
        await signIn(driver, username);
        const items = [products.backpack];
        const cart = await openCart(driver, items);
        const checkout = await openInformation(driver, cart);
        return finishPurchase(driver, cart, checkout, checkoutCustomer, items);
      });
  }
});

describe('Negative Checkout', function () {
  for (const { id, title, customer, missing } of checkoutFailures) {
    const expected = { url: url(routes.information), validation: `Error: ${missing} is required` };
    scenario(id, `standard_user — ${title}`,
      `Tetap di Checkout: Your Information dan menampilkan "${expected.validation}".`, async driver => {
        await signIn(driver);
        const cart = await openCart(driver, [products.backpack]);
        const checkout = await openInformation(driver, cart);
        await checkout.fillInformation(customer);
        const entered = await checkout.information();
        assert.deepEqual(entered, customer, `Nilai field sebelum Continue: ${JSON.stringify(entered)}. Expected: ${JSON.stringify(customer)}.`);
        await checkout.continue();
        const actual = await observeOutcome(driver, routes.information, () => checkout.validationMessage());
        assert.deepEqual(actual, expected, `Setelah Continue: ${JSON.stringify(actual)}. Expected: ${JSON.stringify(expected)}.`);
        return actual;
      });
  }

  scenario(42, 'standard_user — Checkout saat Cart kosong (duplikat SWA-37)',
    'Checkout memerlukan minimal satu item. Pengguna tetap di Cart dengan pesan validasi Cart kosong atau tombol Checkout nonaktif.',
    async driver => {
      await signIn(driver);
      const cart = await openCart(driver);
      if (!await cart.canStartCheckout()) return 'Checkout tidak dapat digunakan. Pengguna tetap di Cart.';
      await cart.startCheckout();
      const actual = await observeOutcome(driver, routes.cart, () => cart.validationMessage());
      assert.equal(actual.url, url(routes.cart), `Cart kosong setelah klik Checkout: ${JSON.stringify(actual)}.`);
      assert.match(actual.validation || '', /cart.*empty|empty.*cart|add.*item/i,
        `Validasi Cart kosong: ${JSON.stringify(actual)}.`);
      return actual;
    });
});
