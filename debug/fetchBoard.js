const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  
  // Find and fill username/password
  await page.locator('#username').fill('admin');
  await page.locator('#password').fill('password123');
  await page.locator('button[type="submit"]').click();
  
  // Wait for projects to be visible and click Web Application
  await page.waitForSelector('text=Web Application');
  await page.click('text=Web Application');
  
  // Wait a moment for board to load
  await page.waitForTimeout(1000);
  
  // Save the board HTML
  const body = await page.content();
  const fs = require('fs');
  fs.writeFileSync('debug-board.html', body, 'utf8');
  console.log('Wrote debug-board.html');
  
  await browser.close();
})();