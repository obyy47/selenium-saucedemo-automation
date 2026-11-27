const assert = require('node:assert/strict');
const { error } = require('selenium-webdriver');
const InventoryPage = require('../pages/InventoryPage');
const { accounts, sorts } = require('../data/testData');
const { signIn, priceInCents, readAndDismissAlert, scenario } = require('./support');

describe('Product List & Sorting', function () {
  for (const { username, sorting } of accounts) {
    for (const option of sorts) {
      scenario(sorting, `${username} — ${option.label}`,
        `Opsi ${option.label} menampilkan produk dalam urutan yang sesuai.`, async driver => {
          await signIn(driver, username);
          const inventory = new InventoryPage(driver);
          const baselineNames = (await inventory.products()).map(product => product.name).sort();
          try {
            await inventory.sortBy(option.value);
            const alert = await readAndDismissAlert(driver);
            assert.equal(alert, null, `Sorting menampilkan dialog: ${alert}`);
          } catch (cause) {
            if (!(cause instanceof error.UnexpectedAlertOpenError)) throw cause;
            const alert = await readAndDismissAlert(driver);
            assert.fail(`Sorting menampilkan dialog: ${alert ?? cause.message}`);
          }

          const selected = await inventory.selectedSort();
          assert.equal(selected, option.value, `Opsi yang aktif: ${selected}`);
          const products = await inventory.products();
          assert.ok(products.length > 1, `Default catalog hanya menampilkan ${products.length} produk.`);
          const names = products.map(product => product.name);
          assert.deepEqual([...names].sort(), baselineNames, `Katalog setelah sorting: ${names.join(' → ')}`);
          if (option.by === 'name') {
            const ordered = [...names].sort((a, b) => option.direction * a.localeCompare(b, 'en', { sensitivity: 'base' }));
            assert.deepEqual(names, ordered,
              `Urutan nama saat ini: ${names.join(' → ')}. Expected: ${ordered.join(' → ')}.`);
          } else {
            const prices = products.map(product => priceInCents(product.price));
            const ordered = [...prices].sort((a, b) => option.direction * (a - b));
            assert.deepEqual(prices, ordered,
              `Urutan harga saat ini (sen): ${prices.join(' → ')}. Expected: ${ordered.join(' → ')}.`);
          }
          return products.map(product => `${product.name} (${product.price})`).join(' → ');
        });
    }
  }
});
