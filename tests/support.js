const assert = require('node:assert/strict');
const { error } = require('selenium-webdriver');
const addContext = require('mochawesome/addContext');
const LoginPage = require('../pages/LoginPage');
const { browserConfig } = require('../utils/browser-config');
const { baseUrl, routes, credentials } = require('../data/testData');

const url = route => new URL(route, baseUrl).href;

async function observeOutcome(driver, startingRoute, message = async () => null, timeout = 5000) {
  const deadline = Date.now() + timeout;
  const start = url(startingRoute);
  return driver.wait(async () => {
    const current = await driver.getCurrentUrl();
    const validation = current === start ? await message() : null;
    if (current !== start || validation || Date.now() >= deadline) {
      return { url: current, validation };
    }
    return false;
  }, timeout + 5000, 'Tidak dapat mengamati hasil navigasi.', 150);
}

async function signIn(driver, username = 'standard_user') {
  const login = new LoginPage(driver);
  await login.open();
  await login.submit(credentials(username));
  const actual = await observeOutcome(driver, routes.login, () => login.validationMessage(), 15000);
  assert.equal(actual.url, url(routes.inventory), `Login ${username}: ${JSON.stringify(actual)}`);
}

function priceInCents(text) {
  const match = /[$](\d+)(?:\.(\d{1,2}))?$/.exec(text.trim());
  assert.ok(match, `Format harga: expected nominal dalam dolar, actual "${text}".`);
  return Number(match[1]) * 100 + Number((match[2] || '').padEnd(2, '0'));
}

async function readAndDismissAlert(driver) {
  try {
    const alert = await driver.switchTo().alert();
    const message = await alert.getText();
    await alert.dismiss();
    return message;
  } catch (cause) {
    if (cause instanceof error.NoSuchAlertError) return null;
    throw cause;
  }
}

function scenario(ids, title, expected, execute) {
  const idLabel = [ids].flat().map(id => `SWA-${id}`).join(' / ');
  it(`${idLabel} ${title}`, async function () {
    addContext(this, { title: 'Expected Result', value: expected });
    addContext(this, {
      title: 'Execution',
      value: `${this.browserVersion} | ${browserConfig().label} | ${process.env.SAUCE_SUITE || 'full'}`,
    });
    try {
      const actual = await execute(this.driver);
      addContext(this, { title: 'Actual Result', value: actual });
      addContext(this, { title: 'Execution Status', value: 'Passed' });
    } catch (cause) {
      const mismatch = cause instanceof assert.AssertionError;
      addContext(this, {
        title: mismatch ? 'Actual Result / Assertion' : 'Execution Error',
        value: cause.message,
      });
      addContext(this, { title: 'Execution Status', value: mismatch ? 'Failed' : 'Automation Execution Failure' });
      if (mismatch) throw cause;
      throw new Error(`Automation Execution Failure — ${cause.name}: ${cause.message}`, { cause });
    }
  });
}

module.exports = { url, signIn, observeOutcome, priceInCents, readAndDismissAlert, scenario };
