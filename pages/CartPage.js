const { BasePage, testId } = require('./BasePage');

const checkout = testId('checkout');

class CartPage extends BasePage {
  async items() {
    const list = await this.readyElement(testId('cart-list'));
    const rows = await list.findElements(testId('inventory-item'));
    return Promise.all(rows.map(async row => ({
      name: await row.findElement(testId('inventory-item-name')).getText(),
      quantity: Number(await row.findElement(testId('item-quantity')).getText()),
      price: await row.findElement(testId('inventory-item-price')).getText(),
    })));
  }

  startCheckout() {
    return this.click(checkout);
  }

  async canStartCheckout() {
    const [button] = await this.driver.findElements(checkout);
    return !!button && await button.isDisplayed() && await button.isEnabled();
  }

  validationMessage() {
    return this.optionalText(testId('error'));
  }
}

module.exports = CartPage;
