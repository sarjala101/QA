// @ts-check
import { test, expect } from '@playwright/test'; //test is annotation and expect is assertion

test.skip('has title', async ({ page }) => {     //before each. after all haru use hunxa has title ko lagi use garna
  await page.goto('https://playwright.dev/');   
  /*yo page ma hala vaneko , await asynchoronous  lagi goto url kholerw browser open garney*/

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);  //verify page tilte 'playwright check garyo 
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();
  // page.getByRole locator find gareko .click() action trigger garyo, role ma vako value link

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible(); //toBeVisible() assertion
});
