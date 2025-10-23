const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  const body = await page.content();
  const fs = require('fs');
  fs.writeFileSync('debug-page.html', body, 'utf8');
  console.log('Wrote debug-page.html');
  await browser.close();
})();
