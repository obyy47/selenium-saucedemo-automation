const { By, Select } = require('selenium-webdriver');
const { BasePage, testId } = require('./BasePage');

const productCard = testId('inventory-item');
const productName = testId('inventory-item-name');
const productPrice = testId('inventory-item-price');
const cartBadge = testId('shopping-cart-badge');
const sortControl = testId('product-sort-container');

class InventoryPage extends BasePage {
  heading() {
    return this.text(testId('title'));
  }

  async products() {
    await this.readyElement(productCard);
    const cards = await this.driver.findElements(productCard);
    return Promise.all(cards.map(async card => ({
      name: await card.findElement(productName).getText(),
      price: await card.findElement(productPrice).getText(),
    })));
  }

  async sortBy(value) {
    const dropdown = await this.readyElement(sortControl);
    await new Select(dropdown).selectByValue(value);
  }

  selectedSort() {
    return this.value(sortControl);
  }

  addProduct(product) {
    return this.click(testId(`add-to-cart-${product.id}`));
  }

  async selectedProductIds() {
    const buttons = await this.driver.findElements(By.css('[data-test^="remove-"]'));
    const ids = await Promise.all(buttons.map(button => button.getAttribute('data-test')));
    return ids.map(id => id.slice('remove-'.length));
  }

  async cartBadgeText() {
    const badges = await this.driver.findElements(cartBadge);
    return badges.length ? badges[0].getText() : null;
  }

  openCart() {
    return this.click(testId('shopping-cart-link'));
  }

  openMenu() {
    // The hamburger button has a stable ID in the archived SauceDemo UI.
    return this.click(By.id('react-burger-menu-btn'));
  }

  menuOptions() {
    const links = [
      'inventory-sidebar-link', 'dynamic-catalog-sidebar-link', 'about-sidebar-link',
      'logout-sidebar-link', 'reset-sidebar-link',
    ];
    return Promise.all(links.map(link => this.text(testId(link))));
  }

  logout() {
    return this.click(testId('logout-sidebar-link'));
  }
}

module.exports = InventoryPage;
