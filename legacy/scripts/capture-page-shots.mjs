import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';

const projectRoot = path.resolve(process.cwd());
const outputDir = path.join(projectRoot, 'docs', 'pages', 'screenshots');
const baseUrl = process.env.PAGE_BASE_URL || 'http://127.0.0.1:3000';

const pages = [
  { name: 'home', path: '/', waitFor: 'text=Turn Trash Into Treasure' },
  { name: 'blueprints', path: '/blueprints', waitFor: 'text=Find Your Next Creation' },
  { name: 'blueprint-detail', path: '/blueprint/1', waitFor: 'text=Geometric Wall Shelf' },
  { name: 'scan', path: '/scan', waitFor: 'text=What do you have?' },
  { name: 'gallery', path: '/gallery', waitFor: 'text=Community Gallery' },
  { name: 'gallery-post', path: '/gallery/1', waitFor: 'text=More from the Community' },
  { name: 'auth', path: '/auth', waitFor: 'text=ReCraft' },
  { name: 'profile', path: '/profile', waitFor: 'text=Profile' },
  { name: 'settings', path: '/settings', waitFor: 'text=Settings' },
];

fs.mkdirSync(outputDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  channel: 'chrome',
});

const page = await browser.newPage({
  viewport: { width: 1440, height: 1600 },
  deviceScaleFactor: 1,
});

async function revealFullPage() {
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(250);
}

for (const item of pages) {
  const url = new URL(item.path, baseUrl).toString();
  if (item.name === 'profile') {
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
      localStorage.setItem('recraft_user', JSON.stringify({
        name: 'Demo Maker',
        email: 'demo@recraft.local',
        initials: 'DM',
        ecoPoints: 245,
        level: 3,
      }));
    });
  }
  await page.goto(url, { waitUntil: 'networkidle' });
  if (item.waitFor) {
    await page.getByText(item.waitFor.replace('text=', ''), { exact: false }).first().waitFor({ state: 'visible', timeout: 30000 });
  }
  await revealFullPage();
  await page.screenshot({ path: path.join(outputDir, `${item.name}.png`), fullPage: true });
}

await browser.close();
console.log(`Saved screenshots to ${outputDir}`);
