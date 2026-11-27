const fs = require('node:fs/promises');
const path = require('node:path');
const addContext = require('mochawesome/addContext');
const { createDriver } = require('../utils/driver');
const { browserConfig } = require('../utils/browser-config');

let testNumber = 0;
exports.mochaHooks = {
  async beforeEach() {
    try {
      this.driver = await createDriver();
      const capabilities = await this.driver.getCapabilities();
      this.browserVersion = `${capabilities.getBrowserName()} ${capabilities.getBrowserVersion()}`;
      await this.driver.manage().setTimeouts({ implicit: 0, pageLoad: 30000, script: 15000 });
    } catch (cause) {
      throw new Error(`Automation Execution Failure — ${browserConfig().label} setup: ${cause.name}: ${cause.message}`, { cause });
    }
  },

  async afterEach() {
    if (!this.driver) return;
    const driver = this.driver;
    this.driver = undefined;
    try {
      if (this.currentTest.state === 'failed' || this.test.err) {
        const { label } = browserConfig();
        const suite = process.env.SAUCE_SUITE || 'full';
        const runId = process.env.SAUCE_RUN_ID || new Date().toISOString().replace(/[:.]/g, '-');
        const id = this.currentTest.title.match(/SWA-\d+/)?.[0] || 'test';
        const destination = path.join('screenshots', label, suite, runId, `${id}-${++testNumber}.png`);
        const screenshot = await driver.takeScreenshot();
        await fs.mkdir(path.dirname(destination), { recursive: true });
        await fs.writeFile(destination, screenshot, 'base64');
        const reportDir = process.env.SAUCE_REPORT_DIR || 'mochawesome-report';
        addContext(this, { title: 'Screenshot', value: path.relative(reportDir, destination).split(path.sep).join('/') });
      }
    } catch (cause) {
      console.warn(`Screenshot gagal disimpan: ${cause.message}`);
    } finally {
      try {
        await driver.quit();
      } catch (cause) {
        throw new Error(`Automation Execution Failure — teardown: ${cause.name}: ${cause.message}`, { cause });
      }
    }
  },
};
