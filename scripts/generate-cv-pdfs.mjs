import { dev } from 'astro';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const server = await dev({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'error' });
let browser;
try {
  browser = await chromium.launch();
  const documents = new Map();
  for (const [lang, locale] of [
    ['en', 'en-GB'],
    ['ro', 'ro-RO'],
  ]) {
    const page = await browser.newPage({ locale });
    await page.emulateMedia({ media: 'print' });
    const response = await page.goto(`http://127.0.0.1:${server.address.port}/${lang}/`);
    if (!response?.ok()) throw new Error(`Could not load the ${lang} CV`);
    await page.locator('.profile-photo').evaluate(image => image.decode());
    await page.evaluate(() => document.fonts.ready);
    documents.set(
      `cosmin-mihai-bratianu-cv-${lang}.pdf`,
      await page.pdf({
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true,
        tagged: true,
      }),
    );
    await page.close();
  }
  for (const directory of ['output/pdf', 'public/cv']) {
    await mkdir(directory, { recursive: true });
    for (const [filename, buffer] of documents) {
      await writeFile(path.join(directory, filename), buffer);
    }
  }
} finally {
  await browser?.close();
  await server.stop();
}
