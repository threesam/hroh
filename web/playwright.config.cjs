const { defineConfig } = require('@playwright/test');

const baseURL = 'http://127.0.0.1:4183';

module.exports = defineConfig({
  testDir: './tests',
  use: { baseURL, serviceWorkers: 'block' },
  webServer: { command: 'node tests/serve.cjs', url: baseURL },
});
