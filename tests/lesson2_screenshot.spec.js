const { test, expect } = require('@playwright/test');
const puppeteer = require('puppeteer');

test ('screenshots', async () => {
  const browser = await puppeteer.launch();
  try {
    const page = await browser.newPage();
    await page.goto('http://uitestingplayground.com/sampleapp');
    // Saves the screenshot directly to the file system
    await page.screenshot({ path: 'body.png' }); 
    const container = page.locator('#container');
    await container.screenshot( {path: 'container.png' });
  } catch (e) {
    console.error(e);
  } finally {
    await browser.close();
  }
});