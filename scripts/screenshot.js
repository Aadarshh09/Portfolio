import { chromium } from 'playwright';
import fs from 'fs';
(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' });
  // wait for sections to be present
  await page.waitForSelector('#projects', { timeout: 5000 }).catch(() => {});
  await page.waitForSelector('#experience', { timeout: 5000 }).catch(() => {});
  // screenshot whole page first
  await page.screenshot({ path: 'screenshot-full.png', fullPage: true });
  // screenshot projects section
  const projects = await page.$('#projects');
  if (projects) {
    await projects.screenshot({ path: 'screenshot-projects.png' });
  }
  // screenshot experience section
  const experience = await page.$('#experience');
  if (experience) {
    await experience.screenshot({ path: 'screenshot-experience.png' });
  }
  await browser.close();
  console.log('Screenshots saved: screenshot-full.png, screenshot-projects.png, screenshot-experience.png');
})();