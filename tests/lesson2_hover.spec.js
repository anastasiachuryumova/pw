  const { test, expect } = require('@playwright/test');
  
  test('get image caption', async({page}) => {
  await page.goto('http://the-internet.herokuapp.com/hovers');
    
  await page.locator(".figure").nth(1).hover;

  await expect(page.getByPlaceholder('name: user1')).toBeVisible;
  });