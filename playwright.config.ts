import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  webServer: {
  command: 'node demo/mock-sso/server.js',
  url: 'http://localhost:3000/login',
  reuseExistingServer: !process.env.CI,
  timeout: 30 * 1000,
},
  outputDir: 'test-results',
  retries: process.env.CI ? 1 : 0,

  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],

  use: {
    baseURL: 'https://www.saucedemo.com/',
    viewport: { width: 1280, height: 720 },
    headless: Boolean(process.env.CI),
    launchOptions: {
    slowMo: process.env.CI ? 0 : 1000,
  },
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
    {
      name: 'firefox',
      use: { browserName: 'firefox' },
    },
    {
      name: 'webkit',
      use: { browserName: 'webkit' },
    },
  ],
});