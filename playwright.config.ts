import { defineConfig, devices } from '@playwright/test'

// GitHub Pages serves the app from a folder named after the repository, so the tests do too.
const address = 'http://localhost:4173/Worth-My-Time/'

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  timeout: 30_000,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: address, trace: 'retain-on-failure' },
  // Tests run against the built files, because only those carry the security policy.
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort --base /Worth-My-Time/',
    url: address,
    reuseExistingServer: false,
  },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    { name: 'webkit', use: devices['Desktop Safari'] },
    { name: 'android', use: devices['Pixel 7'] },
    { name: 'iphone', use: devices['iPhone 14'] },
  ],
})
