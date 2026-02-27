  const { test, expect } = require('@playwright/test');
  
  test('fill login and password', async({page}) => {
  await page.goto('http://uitestingplayground.com/sampleapp');
    
  await page.getByPlaceholder('User Name').click;
  await page.getByPlaceholder('User Name').fill('user');
  await page.getByPlaceholder('********').click;
  await page.getByPlaceholder('********').fill('pwd')
  await page.getByText('Log In').click;

  await expect(page.getByPlaceholder('User Name')).toHaveClass(/form-control/);
  await expect(page.getByPlaceholder('********')).toHaveClass(/form-control/);

  await expect(page.getByText('Welcome, user!')).toBeEmpty;
  });
