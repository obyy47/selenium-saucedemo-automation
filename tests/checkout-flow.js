const assert = require('node:assert/strict');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const InventoryPage = require('../pages/InventoryPage');
const { routes } = require('../data/testData');
const { observeOutcome, priceInCents, url } = require('./support');

async function openCart(driver, products = []) {
  const inventory = new InventoryPage(driver);
  for (const product of products) await inventory.addProduct(product);
  if (products.length) {
    assert.equal(await inventory.cartBadgeText(), String(products.length));
    assert.deepEqual((await inventory.selectedProductIds()).sort(), products.map(p => p.id).sort());
  }
  await inventory.openCart();
  const actual = await observeOutcome(driver, routes.inventory);
  assert.equal(actual.url, url(routes.cart), `Shopping Cart: ${JSON.stringify(actual)}`);
  const cart = new CartPage(driver);
  validateItems(await cart.items(), products);
  return cart;
}

function validateItems(actual, expectedProducts) {
  const received = actual.map(({ name, quantity }) => ({ name, quantity })).sort(byName);
  const expected = expectedProducts.map(({ name }) => ({ name, quantity: 1 })).sort(byName);
  assert.deepEqual(received, expected);
}

const byName = (a, b) => a.name.localeCompare(b.name, 'en');

async function openInformation(driver, cart) {
  await cart.startCheckout();
  const actual = await observeOutcome(driver, routes.cart, () => cart.validationMessage());
  assert.equal(actual.url, url(routes.information), `Checkout: Your Information: ${JSON.stringify(actual)}`);
  const checkout = new CheckoutPage(driver);
  assert.equal(await checkout.heading(), 'Checkout: Your Information');
  return checkout;
}

async function finishPurchase(driver, cart, checkout, customer, items, expectedTotal) {
  await checkout.fillInformation(customer);
  const entered = await checkout.information();
  const inputMatches = Object.keys(customer).every(key => customer[key] === entered[key]);
  const formObservation = inputMatches ? '' : `Field sebelum Continue: ${JSON.stringify(entered)}. Expected: ${JSON.stringify(customer)}. `;
  await checkout.continue();
  const overview = await observeOutcome(driver, routes.information, () => checkout.validationMessage());
  assert.equal(overview.url, url(routes.overview), `${formObservation}Setelah Continue: ${JSON.stringify(overview)}`);
  assert.equal(await checkout.heading(), 'Checkout: Overview');
  const rows = await cart.items();
  validateItems(rows, items);
  const summary = await checkout.summary();
  assert.match(summary.payment, /^SauceCard #\d+$/);
  assert.match(summary.shipping, /Delivery/);
  const subtotal = rows.reduce((sum, item) => sum + priceInCents(item.price) * item.quantity, 0);
  assert.equal(priceInCents(summary.subtotal), subtotal);
  const total = priceInCents(summary.total);
  assert.equal(total, subtotal + priceInCents(summary.tax));
  if (expectedTotal !== undefined) assert.equal(total, expectedTotal);
  await checkout.finish();
  const completed = await observeOutcome(driver, routes.overview);
  assert.equal(completed.url, url(routes.complete), `${formObservation}Setelah Finish: ${JSON.stringify(completed)}`);
  const confirmation = await checkout.confirmationMessage();
  assert.equal(confirmation, 'Thank you for your order!');
  await checkout.backHome();
  const home = await observeOutcome(driver, routes.complete, undefined, 10000);
  assert.equal(home.url, url(routes.inventory), `Back Home: ${JSON.stringify(home)}`);
  assert.equal(await new InventoryPage(driver).cartBadgeText(), null);
  assert.deepEqual(entered, customer, formObservation);
  return `${confirmation} | ${summary.total} | Back Home kembali ke Inventory dengan Cart kosong.`;
}

module.exports = { openCart, openInformation, finishPurchase };
