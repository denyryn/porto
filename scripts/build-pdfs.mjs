/**
 * Regenerates the two download files in public/ from the running site.
 *
 *   npx astro dev --port 4321     # or any base URL
 *   npm run pdf
 *
 * JS is disabled while printing so the scroll-reveal tweens never hide content
 * and Lenis never interferes with the page layout.
 */
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:4321";

/* Prefer the system Chrome channel; fall back to a locally installed
   Chromium binary when Chrome is not present. */
const browser = await chromium
  .launch({ channel: "chrome" })
  .catch(() => chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? "/usr/bin/chromium" }));
const context = await browser.newContext({ javaScriptEnabled: false });
const page = await context.newPage();

await page.goto(`${base}/cv`, { waitUntil: "networkidle" });
await page.pdf({
  path: "public/deny-rianto-cv.pdf",
  format: "A4",
  printBackground: true,
});

/* The portfolio is a slide deck: /deck declares `@page { size: 1280px 720px }`
   and one break per slide, so the CSS page size is the authority here. */
await page.goto(`${base}/deck`, { waitUntil: "networkidle" });
await page.pdf({
  path: "public/deny-rianto-portfolio.pdf",
  preferCSSPageSize: true,
  printBackground: true,
});

await browser.close();
console.log("wrote public/deny-rianto-cv.pdf and public/deny-rianto-portfolio.pdf");
