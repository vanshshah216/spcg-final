const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });
  
  const urls = [
    'https://polyblend.net/',
    'https://polyblend.net/automotive-transportation/',
    'https://polyblend.net/masterbatch-solutions/',
    'https://polyblend.net/case-studies/'
  ];
  
  for (let i = 0; i < urls.length; i++) {
    try {
      await page.goto(urls[i], { waitUntil: 'networkidle', timeout: 15000 });
      await page.screenshot({ path: `public/images/polyblend-screenshot-${i+1}.png` });
    } catch(e) {
      console.log('Failed for ' + urls[i] + ', taking another from homepage');
      await page.goto('https://polyblend.net/', { waitUntil: 'networkidle' });
      await page.evaluate((scrollAmount) => window.scrollBy(0, scrollAmount), (i + 1) * 600);
      await page.waitForTimeout(1000);
      await page.screenshot({ path: `public/images/polyblend-screenshot-${i+1}.png` });
    }
  }
  await browser.close();
})();
