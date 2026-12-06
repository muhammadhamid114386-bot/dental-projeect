import { defineConfig } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
fs.mkdirSync('artifacts', { recursive: true });
process.env.LUMORA_E2E_DB ||= path.resolve('artifacts', 'e2e-' + randomUUID() + '.sqlite');
export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: false,
  workers: 1,
  timeout: 60000,
  reporter: [['list'], ['html', { open: 'never' }]],
  webServer: {
    command: 'node scripts/preview.mjs',
    url: 'http://127.0.0.1:3100',
    timeout: 120000,
    reuseExistingServer: false,
    env: {
      PORT: '3100',
      SITE_URL: 'http://127.0.0.1:3100',
      DATABASE_PATH: process.env.LUMORA_E2E_DB,
      DEMO_MODE: 'true',
      NEXT_DIST_DIR: '.next-e2e',
    },
  },
  use: {
    baseURL: 'http://127.0.0.1:3100',
    headless: true,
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
