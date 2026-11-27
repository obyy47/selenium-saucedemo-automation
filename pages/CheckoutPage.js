const { BasePage, testId } = require('./BasePage');

const fields = {
  firstName: testId('firstName'),
  lastName: testId('lastName'),
  postalCode: testId('postalCode'),
};

class CheckoutPage extends BasePage {
  heading() {
    return this.text(testId('title'));
  }

  async fillInformation(customer) {
    for (const [field, locator] of Object.entries(fields)) {
      await this.fill(locator, customer[field]);
    }
  }

  async information() {
    const entries = [];
    for (const [name, locator] of Object.entries(fields)) {
      entries.push([name, await this.value(locator)]);
    }
    return Object.fromEntries(entries);
  }

  continue() {
    return this.click(testId('continue'));
  }

  validationMessage() {
    return this.optionalText(testId('error'));
  }

  async summary() {
    const [payment, shipping, subtotal, tax, total] = await Promise.all([
      'payment-info-value', 'shipping-info-value', 'subtotal-label', 'tax-label', 'total-label',
    ].map(name => this.text(testId(name))));
    return { payment, shipping, subtotal, tax, total };
  }

  finish() {
    return this.click(testId('finish'));
  }

  confirmationMessage() {
    return this.text(testId('complete-header'));
  }

  backHome() {
    return this.click(testId('back-to-products'));
  }
}

module.exports = CheckoutPage;
