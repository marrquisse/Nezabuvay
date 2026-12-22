import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  outputDir: '../../work/nezabuvay-playwright',
  fullyParallel: true,
  use: { baseURL: 'http://127.0.0.1:3100', browserName: 'chromium', channel: 'chrome' },
  webServer: {
    command: 'npm run dev -- --port 3100',
    url: 'http://127.0.0.1:3100',
    timeout: 90000,
    reuseExistingServer: !process.env.CI,
  },
});
