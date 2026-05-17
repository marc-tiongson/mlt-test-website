import puppeteer from 'puppeteer';
import { mkdir, access } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const screenshotDir = join(__dirname, 'temporary screenshots');
const url = process.argv[2] || 'http://localhost:3001';
const label = process.argv[3] || '';

async function exists(p) { try { await access(p); return true; } catch { return false; } }

async function nextPath() {
  await mkdir(screenshotDir, { recursive: true });
  let n = 1;
  while (await exists(join(screenshotDir, label ? `screenshot-${n}-${label}.png` : `screenshot-${n}.png`))) n++;
  return join(screenshotDir, label ? `screenshot-${n}-${label}.png` : `screenshot-${n}.png`);
}

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true, args: ['--no-sandbox']
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
await page.evaluate(() => document.querySelectorAll('.sf').forEach(el => el.classList.add('in')));
await new Promise(r => setTimeout(r, 400));
const path = await nextPath();
await page.screenshot({ path, fullPage: true });
console.log(`Screenshot saved: ${path}`);
await browser.close();
