const { BasePage, testId } = require('./BasePage');
const { baseUrl } = require('../data/testData');

const username = testId('username');
const password = testId('password');
const login = testId('login-button');

class LoginPage extends BasePage {
  open() {
    return this.driver.get(baseUrl);
  }

  async submit(credentials) {
    await this.fill(username, credentials.username);
    await this.fill(password, credentials.password);
    await this.click(login);
  }

  validationMessage() {
    return this.optionalText(testId("error"));
  }

  async formIsDisplayed() {
    const fields = await Promise.all([username, password, login].map(locator => this.readyElement(locator)));
    const visibility = await Promise.all(fields.map(field => field.isDisplayed()));
    return visibility.every(Boolean);
  }
}

module.exports = LoginPage;
