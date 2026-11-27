const assert = require('node:assert/strict');
const InventoryPage = require('../pages/InventoryPage');
const LoginPage = require('../pages/LoginPage');
const { routes } = require('../data/testData');
const { observeOutcome, scenario, signIn, url } = require('./support');

const denial = route => `Epic sadface: You can only access '${route}' when you are logged in.`;

async function verifyDenial(driver, route) {
  const login = new LoginPage(driver);
  const deadline = Date.now() + 5000;
  const actual = await driver.wait(async () => {
    const current = await driver.getCurrentUrl();
    const message = current === url(routes.login) ? await login.validationMessage() : null;
    if (message || Date.now() >= deadline) return { url: current, message };
    return false;
  }, 10000, 'Tidak dapat mengamati redirect ke Login.', 150);
  const expected = { url: url(routes.login), message: denial(route) };
  assert.deepEqual(actual, expected, `Akses ${route}: ${JSON.stringify(actual)}. Expected: ${JSON.stringify(expected)}.`);
  return actual;
}

describe('Access Control & Session', function () {
  const directAccess = [
    { id: 34, paths: [routes.inventory] },
    { id: 36, paths: [routes.cart] },
    { id: 43, paths: [routes.information, routes.overview] },
  ];
  for (const { id, paths } of directAccess) {
    scenario(id, `akses tanpa sesi ke ${paths.join(' dan ')}`,
      'Setiap URL yang dilindungi kembali ke Login dan menampilkan pesan untuk path yang diminta.', async driver => {
        const actual = {};
        for (const path of paths) {
          await driver.get(url(path));
          actual[path] = await verifyDenial(driver, path);
        }
        return actual;
      });
  }

  scenario([35, 48], 'standard_user — browser Back setelah Logout',
    'Sesi tetap berakhir. Browser Back tidak memulihkan Inventory, Login tampil dan menampilkan pesan penolakan akses ke Inventory.', async driver => {
      await signIn(driver);
      const inventory = new InventoryPage(driver);
      await inventory.openMenu();
      await inventory.logout();
      const signedOut = await observeOutcome(driver, routes.inventory);
      assert.equal(signedOut.url, url(routes.login), `Logout: ${JSON.stringify(signedOut)}`);
      await driver.navigate().back();
      return verifyDenial(driver, routes.inventory);
    });
});
