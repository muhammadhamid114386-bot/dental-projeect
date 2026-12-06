import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: false,
  workers: 1,
  timeout: 60000,
  reporter: [['list'], ['html', { open: 'never' }]],
  webServer: {
    command: 'node scripts/serve-static.mjs --port 3100',
    url: 'http://127.0.0.1:3100',
    timeout: 30000,
    reuseExistingServer: false,
  },
  use: {
    baseURL: 'http://127.0.0.1:3100',
    headless: true,
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chrome',
      use: {
        launchOptions: { executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' },
      },
    },
    {
      name: 'edge',
      use: {
        launchOptions: {
          executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
        },
      },
    },
  ],
});
