// @ts-check
import { defineConfig } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  // Global timeout ( Test Level Timeout )
  //Maximum Time One Test Can Run For 
  timeout: 30*1000,

  // Expect timeout( Assertion Level Timeout )
  expect: {
    timeout: 60000,
  },

  reporter: 'html',

  use: {
    headless: false,
    actionTimeout: 10000,
    navigationTimeout: 20000,
  },
});
