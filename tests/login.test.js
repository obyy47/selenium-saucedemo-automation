const assert = require('node:assert/strict');
const InventoryPage = require('../pages/InventoryPage');
const { scenario, signIn } = require('./support');

describe('Smoke — Login', function () {
  scenario(1, 'standard_user membuka Inventory dengan kredensial valid',
    'Login menampilkan halaman Inventory.', async driver => {
      await signIn(driver);
      const heading = await new InventoryPage(driver).heading();
      assert.equal(heading, 'Products');
      return `Inventory tampil dengan judul "${heading}".`;
    });
});
