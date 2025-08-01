const express = require('express');
const puppeteer = require('puppeteer');

const app = express();

app.get('/', async (req, res) => {
  try {
    const browser = await puppeteer.launch({
      // headless: 'new',
      headless: false,
      args: [
        '--disable-dev-shm-usage',
        '--no-sandbox',
        '--autoplay-policy=no-user-gesture-required',
        '--mute-audio'
      ],
      defaultViewport: { width: 1280, height: 720 }
    });
    const page = await browser.newPage();
    await page.goto('https://www.youtube.com/watch?v=_Z5-P9v3F8w', { waitUntil: 'networkidle2' });

    await page.evaluate(() => {
      const v = document.querySelector('video');
      if (v) v.play();
    });
    res.send('✅ YouTube video opened and started playing!');
  } catch (err) {
    console.error(err);
    res.status(500).send('❌ Failed to open YouTube video');
  }
});

app.listen(3000, () => {
  console.log('🚀 Server is running at http://localhost:3000');
});
