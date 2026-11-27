const { spawnSync } = require('node:child_process');
const { browsers, browserConfig } = require('../utils/browser-config');
const suites = require('../utils/suites');

const args = process.argv.slice(2);
const browser = browsers.includes(args[0]) ? args.shift() : 'chrome';
const flags = args.filter(argument => argument.startsWith('--'));
const names = args.filter(argument => !argument.startsWith('--'));
const suite = names[0] || 'full';
const allowedSuites = ['full', ...Object.keys(suites)];
if (names.length > 1 || !allowedSuites.includes(suite) ||
    flags.some(flag => !['--headless', '--dry-run'].includes(flag))) {
  console.error(`Usage: npm run test:suite -- <chrome|firefox> <${allowedSuites.join('|')}> [--headless] [--dry-run]`);
  process.exit(2);
}

const runId = `${new Date().toISOString().replace(/[:.]/g, '-')}-${process.pid}`;
const env = {
  ...process.env,
  SAUCE_BROWSER: browser,
  SAUCE_HEADLESS: flags.includes('--headless') ? '1' : '0',
  SAUCE_SUITE: suite,
  SAUCE_RUN_ID: runId,
};
const { label } = browserConfig(env);
const reportDir = `reports/${label}/${suite}/${runId}`;
env.SAUCE_REPORT_DIR = reportDir;

const mocha = [require.resolve('mocha/bin/mocha.js'), '--fail-zero'];
if (suite !== 'full') {
  mocha.push('--grep', `SWA-(?:${suites[suite].join('|')})\\b`);
}
if (flags.includes('--dry-run')) {
  mocha.push('--dry-run', '--reporter', 'spec');
} else {
  mocha.push('--reporter-options', `reportDir=${reportDir},reportFilename=selenium-report,inline=true,overwrite=false,json=true`);
}
mocha.push('tests/**/*.test.js');

const run = spawnSync(process.execPath, mocha, { env, stdio: 'inherit' });
if (run.error) console.error(run.error.message);
process.exitCode = run.status ?? 1;
