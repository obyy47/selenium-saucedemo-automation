const { Browser, Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const firefox = require('selenium-webdriver/firefox');
const proxy = require('selenium-webdriver/proxy');
const { browserConfig } = require('./browser-config');

function createDriver() {
  const { browser, headless } = browserConfig();
  const builder = new Builder().disableEnvironmentOverrides().setAlertBehavior('ignore');

  // Selenium Manager resolves the driver when no driver path is supplied.
  if (browser === 'chrome') {
    const options = new chrome.Options().setUserPreferences({
      credentials_enable_service: false,
      'profile.password_manager_enabled': false,
      'profile.password_manager_leak_detection': false,
    });
    if (headless) options.addArguments('--headless');
    if (process.env.SAUCE_BROWSER_BINARY) {
      options.setChromeBinaryPath(process.env.SAUCE_BROWSER_BINARY);
    }
    builder.forBrowser(Browser.CHROME).setChromeOptions(options)
      .setChromeService(new chrome.ServiceBuilder().setHostname('127.0.0.1'));
  } else {
    const options = new firefox.Options();
    if (headless) options.addArguments('-headless');
    if (process.env.SAUCE_BROWSER_BINARY) {
      options.setBinary(process.env.SAUCE_BROWSER_BINARY);
    }
    builder.forBrowser(Browser.FIREFOX).setFirefoxOptions(options)
      .setFirefoxService(new firefox.ServiceBuilder().setHostname('127.0.0.1'));
  }

  // Optional for environments that require an HTTP proxy for browser traffic.
  if (process.env.SAUCE_BROWSER_PROXY) {
    const { host } = new URL(process.env.SAUCE_BROWSER_PROXY);
    builder.setProxy(proxy.manual({ http: host, https: host }));
  }
  return builder.build();
}

module.exports = { createDriver };
