const { chromium } = require('playwright');

(async () => {
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
  page.on('pageerror', err => console.log('BROWSER ERROR:', err.message));

  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000');

  console.log('Clicking admin trigger...');
  await page.click('#admin-trigger');

  console.log('Waiting for login modal...');
  await page.waitForSelector('#admin-login-modal.active');

  console.log('Entering password...');
  await page.fill('#admin-password', 'prasoon123');
  await page.click('button:has-text("Login")');

  console.log('Waiting for dashboard modal...');
  await page.waitForSelector('#admin-dashboard-modal.active');

  console.log('Checking timeline tab...');
  await page.click('button:has-text("Timeline")');
  const timelineRowsCount = await page.locator('#db-timeline-list .db-item-form').count();
  console.log(`Timeline rows populated: ${timelineRowsCount}`);

  console.log('Checking gallery tab...');
  await page.click('button:has-text("Gallery Slides")');
  const galleryRowsCount = await page.locator('#db-gallery-list .db-item-form').count();
  console.log(`Gallery rows populated: ${galleryRowsCount}`);

  console.log('Checking projects tab...');
  await page.click('button:has-text("Projects")');
  const projectRowsCount = await page.locator('#db-projects-list .db-item-form').count();
  console.log(`Project rows populated: ${projectRowsCount}`);

  await browser.close();
  console.log('Browser closed.');
})();
