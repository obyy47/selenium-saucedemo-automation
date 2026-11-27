const browsers = ['chrome', 'firefox'];

function browserConfig(env = process.env) {
  const browser = env.SAUCE_BROWSER || 'chrome';
  if (!browsers.includes(browser)) {
    throw new Error(`Browser "${browser}" tidak didukung. Pilih chrome atau firefox.`);
  }
  const headless = env.SAUCE_HEADLESS === '1';
  return { browser, headless, label: `${browser}-${headless ? 'headless' : 'headed'}` };
}

module.exports = { browsers, browserConfig };
