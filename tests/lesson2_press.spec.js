  const { test, expect } = require('@playwright/test');
  
  test('change button name', async({page}) => {
  await page.goto('http://uitestingplayground.com/textinput');
    
  await page.getByPlaceholder('MyButton').click;
  await page.getByPlaceholder('MyButton').fill('MyButtonMyButtonMyButton');
  await page.getByText("Button That Should Change it's Name Based on Input Value").click;

  await expect(page.getByPlaceholder('MyButtonMyButtonMyButton')).toBeVisible;
  });