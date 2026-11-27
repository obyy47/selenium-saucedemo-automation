const { By, error } = require('selenium-webdriver');

const timeout = 10000;
const testId = name => By.css(`[data-test="${name}"]`);

class BasePage {
  constructor(driver) {
    this.driver = driver;
  }

  async readyElement(locator, enabled = false) {
    return this.driver.wait(async () => {
      const [element] = await this.driver.findElements(locator);
      if (!element) return false;
      try {
        if (!await element.isDisplayed()) return false;
        if (enabled && !await element.isEnabled()) return false;
        return element;
      } catch (cause) {
        if (cause instanceof error.StaleElementReferenceError) return false;
        throw cause;
      }
    }, timeout, `Elemen belum siap: ${locator}`);
  }

  async read(locator, readValue) {
    return this.driver.wait(async () => {
      const [element] = await this.driver.findElements(locator);
      if (!element) return false;
      try {
        if (!await element.isDisplayed()) return false;
        return { value: await readValue(element) };
      } catch (cause) {
        if (cause instanceof error.StaleElementReferenceError) return false;
        throw cause;
      }
    }, timeout, `Elemen tidak dapat dibaca: ${locator}`).then(result => result.value);
  }

  async click(locator) {
    const element = await this.readyElement(locator, true);
    await element.click();
  }

  async fill(locator, value) {
    const current = await this.value(locator);
    if (current === value) return;
    if (current !== '') {
      const field = await this.readyElement(locator, true);
      await field.clear();
    }
    if (value !== '') {
      const field = await this.readyElement(locator, true);
      await field.sendKeys(value);
    }
  }

  value(locator) {
    return this.read(locator, element => element.getProperty('value'));
  }

  text(locator) {
    return this.read(locator, element => element.getText());
  }

  async optionalText(locator) {
    const [element] = await this.driver.findElements(locator);
    if (!element) return null;
    try {
      return await element.isDisplayed() ? await element.getText() : null;
    } catch (cause) {
      if (cause instanceof error.StaleElementReferenceError) return null;
      throw cause;
    }
  }
}

module.exports = { BasePage, testId };
