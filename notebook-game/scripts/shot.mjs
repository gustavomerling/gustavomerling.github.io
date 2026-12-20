// Takes screenshots of the game running on localhost (Playwright + Edge, no browser download).
// Usage: npm run shot -- [--spawn room|corridor|lobby|all] [--pos x,y,z] [--yaw 90] [--pitch -10]
//                     [--steps "hold:KeyW:1200,press:KeyE,wait:1500,shot:name"] [--url http://localhost:5220/] [--out .shots/name.png] [--wait 1500]
// Steps: hold:<code>:<ms> holds the key; look:<yaw>:<pitch> turns the camera; press:<code> presses; wait:<ms> waits; shot:<name> takes a screenshot in the middle; state prints position, E hint, elevator, box and doors.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith('--') ? [...acc, [a.slice(2), all[i + 1]]] : acc), []),
);
const base = args.url ?? 'http://localhost:5220/';
const spawns = args.spawn === 'all' ? ['room', 'corridor', 'lobby'] : [args.spawn ?? 'room'];
const wait = Number(args.wait ?? 1500);
const devmode = args.devmode ? '&devmode=1' : '';

const browser = await chromium.launch({
  channel: 'msedge',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));

try {
for (const spawn of spawns) {
  const q = new URLSearchParams({ shot: '1', spawn });
  if (args.devmode) q.set('devmode', '1');
  if (args.yaw) q.set('yaw', args.yaw);
  if (args.pitch) q.set('pitch', args.pitch);
  if (args.pos) q.set('pos', args.pos);
  await page.goto(`${base}?${q}`);
  await page.waitForFunction(() => window.__gameReady === true, null, { timeout: 30000 });
  await page.waitForTimeout(wait);
  for (const step of (args.steps ?? '').split(',').filter(Boolean)) {
    const [kind, a, b] = step.split(':');
    if (kind === 'hold') {
      await page.keyboard.down(a);
      await page.waitForTimeout(Number(b));
      await page.keyboard.up(a);
    } else if (kind === 'press') await page.keyboard.press(a);
    else if (kind === 'wait') await page.waitForTimeout(Number(a));
    else if (kind === 'shot') {
      mkdirSync('.shots', { recursive: true });
      await page.screenshot({ path: `.shots/${a}.png` });
      console.log('print:', `.shots/${a}.png`);
    } else if (kind === 'state') console.log('state:', JSON.stringify(await page.evaluate(() => window.__gameDebug?.())));
  }
  const out = spawns.length > 1 || !args.out ? `.shots/${spawn}${args.yaw ? `-y${args.yaw}` : ''}.png` : args.out;
  mkdirSync(dirname(out), { recursive: true });
  await page.screenshot({ path: out });
  console.log('print:', out);
  console.log('state:', JSON.stringify(await page.evaluate(() => window.__gameDebug?.())));
}
} catch (e) {
  console.log('FAILED:', e.message.split('\n')[0]);
  process.exitCode = 1;
} finally {
  if (errors.length) console.log('CONSOLE ERRORS:\n' + errors.join('\n'));
  await browser.close();
}
