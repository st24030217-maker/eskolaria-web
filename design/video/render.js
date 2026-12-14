const { chromium } = require('playwright');
const { spawn } = require('child_process');
(async () => {
  const [mode, out] = [process.argv[2], process.argv[3]];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + __dirname + '/promo.html' + (process.argv[4]||''));
  await p.waitForTimeout(500);
  if (mode === 'stills') {
    const ts = [0.8, 4.5, 8.6, 12, 15.6, 18.9, 22.5, 25.8, 28.4];
    for (const t of ts) { await p.evaluate(t => render(t), t); await p.screenshot({ path: `${out}/st_${t}.jpg`, quality: 70, type: 'jpeg' }); }
  } else {
    const fps = 30, N = 30 * fps;
    const ff = spawn('ffmpeg', ['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-i','-','-c:v','libx264','-preset','medium','-crf','22','-pix_fmt','yuv420p','-vf','scale=1280:720','-movflags','+faststart',out], { stdio: ['pipe','inherit','inherit'] });
    for (let i = 0; i < N; i++) {
      await p.evaluate(t => render(t), i / fps);
      const buf = await p.screenshot({ type: 'jpeg', quality: 90 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 150 === 0) console.log('frame', i);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await b.close();
})();
