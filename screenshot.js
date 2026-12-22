const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const input = process.argv[2] || 'sep-2020.html';
const output = process.argv[3] || `screenshots/${path.basename(input, '.html')}.pdf`;
const pageRanges = process.argv[4];
const url = input.startsWith('http')
  ? input
  : `http://127.0.0.1:8080/${input.replace(/^\/+/, '')}`;

function findOnPath(command) {
  return (process.env.PATH || '')
    .split(path.delimiter)
    .map((directory) => path.join(directory, command))
    .find((candidate) => fs.existsSync(candidate));
}

async function launchBrowser() {
  try {
    return await puppeteer.launch({ args: ['--no-sandbox'] });
  } catch (error) {
    const executablePath = [
      process.env.PUPPETEER_EXECUTABLE_PATH,
      findOnPath('google-chrome'),
      findOnPath('chromium'),
      findOnPath('chromium-browser'),
      '/usr/bin/google-chrome',
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    ].find((candidate) => candidate && fs.existsSync(candidate));

    if (!executablePath) throw error;
    return puppeteer.launch({ executablePath, args: ['--no-sandbox'] });
  }
}

(async () => {
  const browser = await launchBrowser();
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto(url, { waitUntil: 'networkidle0' });
  fs.mkdirSync(path.dirname(output), { recursive: true });
  await page.pdf({
    path: output,
    ...(pageRanges ? { pageRanges } : {}),
    format: 'letter',
    printBackground: true
  });
  await browser.close();
})();
