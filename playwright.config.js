const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'off', screenshot: 'off', video: 'off',
    acceptDownloads: true
  },
  webServer: {
    command: 'node scripts/serve.cjs',
    url: 'http://127.0.0.1:4173/index.html',
    reuseExistingServer: !process.env.CI
  },
  projects: [
    { name: 'Chrome', use: { ...devices['Desktop Chrome'], browserName: 'chromium', channel: 'chrome' } },
    { name: 'Edge', use: { ...devices['Desktop Edge'], browserName: 'chromium', channel: 'msedge' } },
    { name: 'Firefox', use: { ...devices['Desktop Firefox'], browserName: 'firefox' } },
    { name: 'WebKit', use: { ...devices['Desktop Safari'], browserName: 'webkit' } },
    { name: 'Mobile Chrome', use: { ...devices['Pixel 7'], browserName: 'chromium' } },
    { name: 'Mobile Safari', use: { ...devices['iPhone 13'], browserName: 'webkit' } }
  ]
});
