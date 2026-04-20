import { test, expect } from '@playwright/test';

/* Valid Login Test */
test('valid login test', async ({ page }) => {        
  await page.goto('https://practicetestautomation.com/practice-test-login/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.locator('#username').fill('student');
  await page.locator('#password').fill('Password123');

  await page.locator('#submit').click();

  await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');
});


/* Valid Username + Invalid Password */
test('valid username and invalid password', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.locator('#username').fill('student');
  await page.locator('#password').fill('Password');

  await page.locator('#submit').click();

  const error = page.locator('#error');
  

  await expect(error).toBeVisible();
  await expect(error).toHaveText('Your password is invalid!');
});

test('invalid username and valid password', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.locator('#username').fill('wrongUser');
  await page.locator('#password').fill('Password123');

  await page.locator('#submit').click();

  const error = page.locator('#error');

  await expect(error).toBeVisible();
  await expect(error).toHaveText('Your username is invalid!');
});

test('invalid username and invalid password', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.locator('#username').fill('wrongUser');
  await page.locator('#password').fill('wrongPass');

  await page.locator('#submit').click();

  const error = page.locator('#error');

  await expect(error).toBeVisible();
  await expect(error).toHaveText('Your username is invalid!');
});

test('empty username and empty password', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.locator('#username').fill('');
  await page.locator('#password').fill('');

  await page.locator('#submit').click();

  const error = page.locator('#error');

  await expect(error).toBeVisible();
});

