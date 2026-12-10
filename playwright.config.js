const { defineConfig } = require('@playwright/test');
const config = require('./api-tests/config/env');

module.exports = defineConfig({
  testDir: './api-tests/specs',
  timeout: 15000,
  workers: 1, // DummyJSON limita a 100 peticiones; evitamos ráfagas
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: config.baseURL,
    extraHTTPHeaders: { Accept: 'application/json' },
  },
});