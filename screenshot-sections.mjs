import puppeteer from 'puppeteer';
import { mkdir } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const dir = join(__dirname, 'temporary screenshots');
await mkdir(dir, { recursive: true });

const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://localhost:3001', { waitUntil: 'networkidle2' });
await page.evaluate(() => document.querySelectorAll('.sf').forEach(el => el.classList.add('in')));
await new Promise(r => setTimeout(r, 500));

const shots = [
  { name: 'hero', y: 0 },
  { name: 'hero-bottom', y: 700 },
  { name: 'stats-thinking', y: 1400 },
  { name: 'channels', y: 2500 },
  { name: 'agent-proof', y: 3400 },
  { name: 'pricing', y: 4400 },
  { name: 'comparison', y: 5500 },
  { name: 'blog-cta', y: 6400 },
  { name: 'footer', y: 999999 },
];

for (const { name, y } of shots) {
  await page.evaluate(yPos => window.scrollTo(0, yPos), y);
  await new Promise(r => setTimeout(r, 150));
  await page.screenshot({ path: join(dir, `s-${name}.png`) });
  console.log(`✓ ${name}`);
}

await browser.close();
