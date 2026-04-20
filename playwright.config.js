// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',   //test folder  jaha example.spec.js xa
  /* Run tests in files in parallel */

  fullyParallel: true,      // multiple test haru parallely run garney ki nagrney   

  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI, //kunai pani test ma .only xa vaney kunai pani test run nagar vaneko 

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0, //fail vayo vaney 2 choti retry garney (total test run 3 choti )
                                    //then only return fail

  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,  //workers ra parallel link hunxa jati oota 
                                             //worker xa teti oota test parallely run hunxa

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',  //repert vitra rsesult aaunu ko karan

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {  //yo project/framework ma kk use vairako xa 

    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'https://thinking-tester-contact-list.herokuapp.com/',
    screenshot:"only-on-failure",
    video:"retain-on-failure",

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry', //trace debug lagi kam lagxa
  },

  /* Configure projects for major browsers */
  projects: [    //mathi import gareko devices jastai ho
    {
      name: 'chromium', //eniharu defaul install vako
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',// testai aaru chaiya install dekhi add garna milxa 
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

