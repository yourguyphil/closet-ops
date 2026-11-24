import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests', testMatch: '**/*.spec.ts',
  use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:4173', trace: 'retain-on-failure' },
  webServer: { command: 'node tests/serve-dist.mjs', url: 'http://127.0.0.1:4173/closet-ops/', reuseExistingServer: !process.env.CI },
});
