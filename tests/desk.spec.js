/* Workspace 1, the MIMEI desk: the city at night (desk/city.js), with nothing over it.
   On the picture there is only the clock (always), the 未 mark with the four
   workspaces (up with the mouse, Esc or Tab) and the lesson's button: a bracket of
   light on its unit's window and the name beside it (#cr-sign, "the sign" in these
   tests), up with the mouse or a key. Enter or a click opens its lesson; ← and → go
   through every lesson. Everything is read from the real course and progress. */
import { test, expect, boot, key, activeWs } from './helpers.js';

const desk = page => page.evaluate(() => window.ossuary.desk());
const up = page => expect.poll(async () => (await desk(page)).started, { timeout: 8000 }).toBe(true);
const shown = async page => (await desk(page)).page;
const written = page => page.evaluate(async () => (await import('/src/data/course.js')).writtenLessons().map(l => ({ id: l.id, n: l.n, title: l.title, g: l.g, mins: l.mins })));
const seed = (page, store) => page.addInitScript(store => {
  if (sessionStorage.getItem('seeded')) return;
  sessionStorage.setItem('seeded', '1');
  localStorage.clear();
  localStorage.setItem('ossuary-1', JSON.stringify(store));
}, store);
/** The middle of the sign's face, on screen. */
const faceMid = async page => {
  const f = (await desk(page)).world.face;
  return { x: f.reduce((a, p) => a + p[0], 0) / 4, y: f.reduce((a, p) => a + p[1], 0) / 4 };
};
const menuOpacity = page => page.locator('#cr-menu').evaluate(el => +getComputedStyle(el).opacity);
/** How far the lesson's bracket and name are up, 0..1. */
const nameUp = async page => (await desk(page)).name;
const sleep = ms => new Promise(r => setTimeout(r, ms));

test.describe('the desk', () => {
  test('a fresh save: the sign says Begin 1.0, the corners are read from the course and the clock', async ({ page, errors }) => {
    await boot(page);
    await up(page);
    const all = await written(page);
    const p = await shown(page);
    expect(p.kind).toBe('begin');
    expect(p.id).toBe(all[0].id);
    expect(p.lines).toContain(all[0].title);
    expect(p.lines.at(-1)).toMatch(/^▶ BEGIN/);
    await expect(page.locator('#cr-sign')).toHaveAccessibleName(new RegExp(`^Begin ${all[0].n.replace('.', '\\.')}, ${all[0].title}\\.`));
    await expect(page.locator('#cr-sign')).toHaveAccessibleDescription(/Enter opens it/);

    /* the bar, the wallpaper and the screen effects step aside: the picture is the screen */
    for (const sel of ['#bar', '#wall', '.fx-layers']) await expect(page.locator(sel)).toBeHidden();
    const box = await page.locator('#desk').boundingBox();
    const vp = page.viewportSize();
    expect(box, 'the desk is the whole screen').toEqual({ x: 0, y: 0, width: vp.width, height: vp.height });

    /* the one thing always on the picture: the clock */
    const now = await page.evaluate(() => { const d = new Date(); return { hm: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` }; });
    await expect(page.locator('.cr-clock')).toHaveText(/^\d\d:\d\d$/);
    expect(Math.abs(parseInt((await page.locator('.cr-clock').textContent()).replace(':', ''), 10) - parseInt(now.hm.replace(':', ''), 10)) % 2400).toBeLessThanOrEqual(1);
    expect(await page.locator('.cr-hud').evaluate(el => getComputedStyle(el, '::before').content), 'nothing behind the clock').toMatch(/^(none|normal)$/);

    /* the clean desk: no weather word, date, goal, week, notes, sound, scene or motion control on it */
    for (const sel of ['.cr-wxw', '.cr-date', '#cr-promise', '#cr-goal', '#cr-week', '#cr-nights', '#oss-revisit', '#oss-bak', '#cr-snd', '#desk .tog', '#cr-gear', '#cr-pop', '.cr-scrim', '#desk .m.bl', '#desk .m.br'])
      await expect(page.locator(sel), sel).toHaveCount(0);
    expect(await page.locator('#desk button').count(), 'the lesson and the four workspaces').toBe(5);
    expect(errors).toEqual([]);
  });

  test('the city loads on sight, holds still off the desk, and runs again on it', async ({ page, errors }) => {
    await boot(page);
    await up(page);
    let r = await desk(page);
    expect(r.world.missing).toEqual([]);
    expect(r.held).toBe(false);
    await expect(page.locator('#desk .city-host canvas')).toHaveCount(1);         // the city (desk/city.js)
    await expect(page.locator('#desk .city-br')).toHaveCount(1);                  // the bracket on the unit's window
    await expect.poll(async () => (await desk(page)).fade).toBe(0);               // the fade-in is over
    await key(page, 'Alt+Digit2');
    expect(await activeWs(page)).toBe(2);
    await expect(page.locator('#desk')).toBeHidden();
    await expect.poll(async () => (await desk(page)).held).toBe(true);
    const a = (await desk(page)).world.frames;
    await sleep(600);
    expect((await desk(page)).world.frames, 'no frames while the desk is away').toBe(a);
    await key(page, 'Alt+Digit1');
    await expect(page.locator('#desk')).toBeVisible();
    await expect.poll(async () => (await desk(page)).world.frames).toBeGreaterThan(a);
    r = await desk(page);
    expect(r.held).toBe(false);
    expect(r.entered).toBe(true);
    expect(errors).toEqual([]);
  });

  test('the lamps: finished units burn cold, the unit you are in is the one warm lamp, and the light is in the picture', async ({ page, errors }) => {
    const all = await (async () => { await boot(page); return written(page); })();
    const units = [...new Set(all.map(l => l.g))];
    const firstTwo = all.filter(l => units.indexOf(l.g) < 2).map(l => l.id);
    /* what the picture holds where a unit's window is: the mean of its pixels' red, green and blue */
    const glow = (p, unit) => p.evaluate(async unit => {
      const { CITY } = await import('/src/data/city.js');
      const c = document.querySelector('#desk .city-host canvas'), box = c.getBoundingClientRect(), k = c.width / box.width;
      const s = Math.max(box.width / CITY.w, box.height / CITY.h), ox = (box.width - CITY.w * s) / 2, oy = (box.height - CITY.h * s) / 2;
      const q = CITY.units[unit].quad, xs = q.map(p => (ox + p[0] * s) * k), ys = q.map(p => (oy + p[1] * s) * k);
      const x = Math.floor(Math.min(...xs)), y = Math.floor(Math.min(...ys)), w = Math.ceil(Math.max(...xs)) - x, h = Math.ceil(Math.max(...ys)) - y;
      const d = c.getContext('2d').getImageData(x, y, w, h).data, m = [0, 0, 0];
      for (let i = 0; i < d.length; i += 4) { m[0] += d[i]; m[1] += d[i + 1]; m[2] += d[i + 2]; }
      return m.map(v => v / (d.length / 4));
    }, unit);
    await up(page);
    const dark = [await glow(page, 0), await glow(page, 1), await glow(page, 2), await glow(page, 5)];
    let w = (await desk(page)).world;
    expect(w.here, 'a fresh save is in unit I').toBe(0);
    expect(w.lamps.warm).toEqual([1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(w.lamps.cold, 'nothing is finished').toEqual([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(w.drawn[0], 'drawn at the screen\'s own pixels').toBe(Math.round(page.viewportSize().width * await page.evaluate(() => devicePixelRatio)));
    expect(dark[0][0], 'unit I is the warm lamp: more red than blue').toBeGreaterThan(dark[0][2] + 25);
    await key(page, 'Alt+Digit2');                                                    // this page's desk holds while the other one is looked at

    const ctx = await page.context().browser().newContext({ viewport: { width: 1600, height: 1000 }, baseURL: page.url().replace(/\/index\.html.*$/, '') });
    const p2 = await ctx.newPage();
    const errs = [];
    p2.on('pageerror', e => errs.push(e.message));
    p2.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await seed(p2, { done: firstTwo, mimei: 1, unitsSeen: units.slice(0, 2) });
    await boot(p2);
    await up(p2);
    w = (await desk(p2)).world;
    expect(w.done).toEqual([0, 1]);
    expect(w.here).toBe(2);
    expect(w.lamps.cold).toEqual([1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(w.lamps.warm).toEqual([0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const lit = [await glow(p2, 0), await glow(p2, 1), await glow(p2, 2), await glow(p2, 5)];
    for (const u of [0, 1]) {
      expect(lit[u][2], `unit ${u + 1} burns cold: more blue than red`).toBeGreaterThan(lit[u][0] + 15);
      expect(lit[u][2], `unit ${u + 1} is lit`).toBeGreaterThan(dark[1][2] + 40);
    }
    expect(lit[2][0], 'unit III is the warm lamp').toBeGreaterThan(lit[2][2] + 25);
    expect(lit[2][0]).toBeGreaterThan(dark[2][0] + 60);
    for (const c of [0, 1, 2]) expect(Math.abs(lit[3][c] - dark[3][c]), 'a unit not reached is left as the city has it').toBeLessThan(3);
    expect(errs).toEqual([]);
    await ctx.close();
    expect(errors).toEqual([]);
  });

  test('a city that finishes loading while another workspace is up is there on coming back', async ({ page, errors }) => {
    let hold = true;
    await page.route(/\/assets\/city\/.*\.(avif|webp)$/, async r => {
      while (hold) await sleep(50);
      await r.continue().catch(() => {});
    });
    await boot(page);
    await key(page, 'Alt+Digit4');                                                    // away before the picture has come
    await expect(page.locator('#win-settings')).toBeVisible();
    hold = false;
    await up(page);                                                                   // it arrives with the desk hidden
    await key(page, 'Alt+Digit1');
    await expect(page.locator('#cr-sign')).toBeVisible();
    const vp = page.viewportSize(), dpr = await page.evaluate(() => devicePixelRatio);
    expect((await desk(page)).world.drawn, 'fitted to the screen').toEqual([Math.round(vp.width * dpr), Math.round(vp.height * dpr)]);
    const lit = await page.evaluate(() => {
      const c = document.querySelector('#desk .city-host canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      let n = 0;
      for (let i = 0; i < d.length; i += 4 * 97) if (d[i] + d[i + 1] + d[i + 2] > 24) n++;
      return n / (d.length / (4 * 97));
    });
    expect(lit, 'the picture is on the canvas, not black').toBeGreaterThan(.5);
    expect(errors).toEqual([]);
  });

  /* what the picture holds in two places: where the near shark's tail is when the loop begins (it swims on from there), and a piece of
     the sky that no shark, no light of theirs and no car ever comes near (tools/citydesk.py says which: `quiet`).
     Read from a copy: Chrome draws a canvas that has been read a few times on the processor from then on, and scales a picture a touch
     differently there (a dozen values in these places), so reading the desk's own canvas would change what it shows next */
  const places = page => page.evaluate(async () => {
    const { CITY } = await import('/src/data/city.js');
    const c = document.querySelector('#desk .city-host canvas'), box = c.getBoundingClientRect(), k = c.width / box.width;
    const s = Math.max(box.width / CITY.w, box.height / CITY.h), ox = (box.width - CITY.w * s) / 2, oy = (box.height - CITY.h * s) / 2;
    const copy = new OffscreenCanvas(c.width, c.height).getContext('2d', { willReadFrequently: true });
    copy.drawImage(c, 0, 0);
    const px = (x, y, w, h) => Array.from(copy.getImageData(Math.round((ox + x * s) * k), Math.round((oy + y * s) * k), Math.round(w * s * k), Math.round(h * s * k)).data);
    return { tail: px(880, 440, 90, 120), city: px(...CITY.motion.quiet) };
  });
  const differ = (a, b) => a.reduce((n, v, i) => n + (Math.abs(v - b[i]) > 6 ? 1 : 0), 0);
  const film = async page => (await desk(page)).world.film;
  const moving = page => expect.poll(async () => { const f = await film(page); return !!f && f.up === 1 && f.on; }, { timeout: 30000 }).toBe(true);
  const fetched = page => page.evaluate(() => performance.getEntriesByType('resource').filter(r => /assets\/city\//.test(r.name)).map(r => ({ file: r.name.split('/').pop(), asked: r.startTime, came: r.responseEnd })));
  const MOVES = /^(stage|traffic|sharks)\./;

  test('the city moves: the films come after the picture, the sharks swim on, what nothing passes stays as it was, and off the desk it all holds', async ({ page, errors }) => {
    await boot(page, { query: '?noboot&fx=3' });
    await up(page);
    const still = await places(page);                                                 // the picture, before anything moves
    await moving(page);
    const a = await places(page);
    await sleep(1500);
    const b = await places(page);
    expect(differ(a.tail, b.tail), 'the near shark has swum on').toBeGreaterThan(200);
    expect(differ(a.city, b.city), 'where nothing passes, nothing changes').toBe(0);
    /* the picture and the stage are two files, packed apart: a few values in ten thousand sit a little apart (10 of 49,284 when this was written) */
    expect(differ(still.city, b.city), 'and it is the picture that came first').toBeLessThan(still.city.length / 1000);
    const w = (await desk(page)).world;
    expect(w.missing).toEqual([]);
    const files = await fetched(page), pic = files.find(f => /^city\./.test(f.file)), moves = files.filter(f => MOVES.test(f.file));
    expect(moves.map(f => f.file).sort()).toEqual(['sharks.mp4', 'stage.avif', 'traffic.mp4']);
    for (const f of moves) expect(f.asked, `${f.file} is asked for once the picture has come`).toBeGreaterThanOrEqual(pic.came);
    /* off the desk the films hold their place, and go on from it */
    await key(page, 'Alt+Digit2');
    await expect.poll(async () => (await desk(page)).held).toBe(true);
    await expect.poll(async () => (await film(page)).on, { message: 'the films stand while the desk is away' }).toBe(false);
    const at = (await film(page)).at;
    await sleep(600);
    expect((await film(page)).at, 'nothing moves while the desk is away').toEqual(at);
    await key(page, 'Alt+Digit1');
    await expect.poll(async () => (await film(page)).at.every((t, i) => t > at[i]), { message: 'and go on from there' }).toBe(true);
    expect((await fetched(page)).filter(f => MOVES.test(f.file)).length, 'nothing is fetched a second time').toBe(3);
    expect(errors).toEqual([]);
  });

  test('standing still, the city is the picture as rendered and nothing more is fetched; set to Still while it moves, it is the picture again', async ({ page, errors }) => {
    await boot(page, { query: '?noboot&fx=0' });
    await up(page);
    await sleep(700);
    expect(await film(page), 'no films').toBe(null);
    expect((await fetched(page)).filter(f => MOVES.test(f.file)), 'neither the stage nor a film is fetched').toEqual([]);
    const rest = await places(page);
    await boot(page, { query: '?noboot&fx=3' });
    await up(page);
    await moving(page);
    await sleep(1500);
    expect(differ((await places(page)).tail, rest.tail), 'the shark has left its place in the picture').toBeGreaterThan(200);
    await key(page, 'Alt+Digit4');
    await page.locator('#set-fx-static').click();
    await key(page, 'Alt+Digit1');
    await expect.poll(async () => (await desk(page)).world.motion).toBe('still');
    await expect.poll(async () => differ((await places(page)).tail, rest.tail), { message: 'the picture as it was rendered' }).toBe(0);
    expect(await film(page)).toMatchObject({ up: 0, on: false });
    /* and back: the moving city comes up again over the picture */
    await key(page, 'Alt+Digit4');
    await page.locator('#set-fx-full').click();
    await key(page, 'Alt+Digit1');
    await moving(page);
    expect(errors).toEqual([]);
  });

  test('where a film cannot be had the city stays the picture, and the desk goes on', async ({ page, errors }) => {
    await page.route(/\/assets\/city\/sharks\.mp4$/, r => r.fulfill({ status: 404, body: '' }));
    await boot(page, { query: '?noboot&fx=3' });
    await up(page);
    const rest = await places(page);
    await expect.poll(async () => (await desk(page)).world.missing, { timeout: 15000 }).toEqual(['films']);
    expect(await film(page)).toBe(null);
    await sleep(400);
    expect(differ((await places(page)).tail, rest.tail), 'the picture stays').toBe(0);
    await expect(page.locator('#cr-sign')).toBeVisible();
    await key(page, 'ArrowRight');                                                    // the lesson's button still works
    await expect.poll(async () => (await shown(page)).id).not.toBe((await written(page))[0].id);
    expect(errors.filter(e => !/sharks\.mp4|404/.test(e)), 'nothing else went wrong').toEqual([]);
  });

  test('← and → flip the sign through every lesson, wrap at the ends, and say so', async ({ page, errors }) => {
    await boot(page);
    await up(page);
    const all = await written(page);
    await key(page, 'ArrowRight');
    expect((await shown(page)).id).toBe(all[1].id);
    await expect(page.locator('#live')).toContainText(`${all[1].n}, ${all[1].title}`);
    await expect(page.locator('#cr-say')).toContainText(all[1].title);
    await key(page, 'ArrowLeft');
    await key(page, 'ArrowLeft');
    expect((await shown(page)).id, 'left of the first is the last').toBe(all.at(-1).id);
    await key(page, 'ArrowRight');
    expect((await shown(page)).id).toBe(all[0].id);
    expect(errors).toEqual([]);
  });

  test('Enter opens the lesson on the sign with the leap, and the lesson comes out of the black', async ({ page, errors }) => {
    await boot(page);
    await up(page);
    const all = await written(page);
    await key(page, 'ArrowRight');
    await key(page, 'Enter');
    expect((await desk(page)).leaping).toBe(true);
    await key(page, 'ArrowRight');                                                    // keys wait while it leaps
    expect((await shown(page)).id).toBe(all[1].id);
    await expect.poll(() => activeWs(page), { timeout: 12000 }).toBe(2);
    await expect(page.locator('#st-scroll h1')).toContainText(all[1].title);
    await expect.poll(async () => (await desk(page)).leaping, { timeout: 8000 }).toBe(false);
    await expect(page.locator('#leap')).not.toHaveClass(/on/);
    await expect.poll(() => page.locator('#leap').evaluate(el => +getComputedStyle(el).opacity)).toBe(0);
    /* back on the desk, the sign is about the lesson that is open */
    await key(page, 'Alt+Digit1');
    await expect.poll(async () => (await shown(page)).id).toBe(all[1].id);
    expect(errors).toEqual([]);
  });

  test('a click on the sign opens it too, and the sign is the only thing that does', async ({ page, errors }) => {
    await boot(page);
    await up(page);
    const all = await written(page);
    await page.mouse.click(700, 700);                                                 // the city is not a door
    await sleep(300);
    expect(await activeWs(page)).toBe(1);
    const m = await faceMid(page);
    await page.mouse.click(m.x, m.y);
    await expect.poll(() => activeWs(page), { timeout: 12000 }).toBe(2);
    await expect(page.locator('#st-scroll h1')).toContainText(all[0].title);
    expect(errors).toEqual([]);
  });

  test('under reduced motion the desk is still, and the leap is a short fade', async ({ page, errors }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await boot(page);
    await up(page);
    expect((await desk(page)).motion).toBe('still');
    expect((await desk(page)).world.motion).toBe('still');
    const t0 = Date.now();
    await page.locator('#cr-sign').focus();
    await key(page, 'Enter');
    await expect.poll(() => activeWs(page), { timeout: 12000, intervals: [50] }).toBe(2);   // read often: the poll's own back-off must not be what is timed
    expect(Date.now() - t0, 'a fade, not a fall').toBeLessThan(2500);
    expect(errors).toEqual([]);
  });

  test('the menu comes up with the mouse and goes again; Esc pins it and lets it go', async ({ page, errors }) => {
    await boot(page);
    await up(page);
    expect(await menuOpacity(page)).toBe(0);
    /* arriving shows the lesson's name once; left alone it goes, and the unit windows stay lit */
    await expect.poll(() => nameUp(page), { timeout: 15000 }).toBe(0);
    expect((await desk(page)).world.here, 'the lamp of the unit you are in').toBe(0);
    await page.mouse.move(600, 400);
    await page.mouse.move(640, 420);
    await expect.poll(() => menuOpacity(page)).toBeGreaterThan(.95);
    await expect.poll(() => nameUp(page), { timeout: 4000 }).toBeGreaterThan(.95);
    expect((await desk(page)).menu.idle).toBe(false);
    /* 2.6s still, then it goes — on the desk's clock, which slows with the frames on a loaded machine (dt ≤ 0.1s) */
    await expect.poll(() => menuOpacity(page), { timeout: 12000 }).toBe(0);
    expect((await desk(page)).menu.idle).toBe(true);
    await expect.poll(() => nameUp(page), { timeout: 12000 }).toBe(0);
    /* a key on the desk brings the name up without the switch */
    await key(page, 'ArrowRight');
    await expect.poll(() => nameUp(page), { timeout: 4000 }).toBeGreaterThan(.95);
    expect(await menuOpacity(page)).toBe(0);
    await key(page, 'ArrowLeft');
    await key(page, 'Escape');
    expect((await desk(page)).menu.pinned).toBe(true);
    await expect.poll(() => menuOpacity(page)).toBeGreaterThan(.95);
    await sleep(3200);
    expect(await menuOpacity(page), 'pinned, it stays').toBeGreaterThan(.95);
    await key(page, 'Escape');
    expect((await desk(page)).menu.pinned).toBe(false);
    await expect.poll(() => menuOpacity(page), { timeout: 6000 }).toBe(0);
    expect(errors).toEqual([]);
  });

  test('Tab finds the sign (with a ring), then the menu, which comes up while the keyboard is in it', async ({ page, errors }) => {
    await boot(page);
    await up(page);
    for (let i = 0; i < 4 && await page.evaluate(() => document.activeElement.id) !== 'cr-sign'; i++) await key(page, 'Tab');
    expect(await page.evaluate(() => document.activeElement.id)).toBe('cr-sign');
    await expect.poll(() => page.locator('.cr-ring').evaluate(el => +getComputedStyle(el).opacity)).toBe(1);
    await key(page, 'Tab');
    expect(await page.evaluate(() => !!document.activeElement.closest('#cr-menu'))).toBe(true);
    await expect.poll(() => menuOpacity(page)).toBeGreaterThan(.95);
    await sleep(3400);
    expect(await menuOpacity(page), 'the keyboard keeps it up').toBeGreaterThan(.95);
    expect(errors).toEqual([]);
  });

  test('there is no light scene: an old save that chose Ice opens as night, and the switch walks to the other workspaces', async ({ page, errors }) => {
    await seed(page, { scene: 'ice', mimei: 1 });
    await boot(page, { query: '?noboot&time=23:30' });
    await up(page);
    expect((await desk(page)).scene).toBe('night');
    expect(await page.evaluate(() => window.ossuary.state.scene)).toBe('night');
    await expect(page.locator('#desk')).not.toHaveClass(/\bice\b/);
    /* the workspace buttons */
    await key(page, 'Escape');
    await page.locator('#cr-menu .ws [data-ws="4"]').click();
    expect(await activeWs(page)).toBe(4);
    await expect(page.locator('#win-settings')).toBeVisible();
    await expect(page.locator('#set-scene-ice'), 'no scene control in settings').toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.dataset.scene)).toBe('night');
    expect(errors).toEqual([]);
  });

  test('the shell keeps its own classes: the switch does not breathe', async ({ page, errors }) => {
    /* the shell has a .live (a breathing dot); it once reached the desk and the menu pulsed */
    await boot(page, { query: '?noboot&fx=3&time=23:30' });
    await up(page);
    await key(page, 'Escape');
    await expect.poll(() => menuOpacity(page)).toBeGreaterThan(.95);
    expect(await page.evaluate(() => getComputedStyle(document.querySelector('#cr-menu')).animationName), 'the switch fades on the desk clock, nothing else').toBe('none');
    const ops = [];
    for (let i = 0; i < 6; i++) { ops.push(await menuOpacity(page)); await sleep(350); }
    expect(Math.min(...ops), 'pinned, it holds still').toBeGreaterThan(.95);
    expect(errors).toEqual([]);
  });

  test('late at night the city is the late plate; the time can be pinned for a picture', async ({ page, errors }) => {
    await boot(page, { query: '?noboot&time=02:40' });
    await up(page);
    expect((await desk(page)).scene).toBe('late');
    await expect(page.locator('.cr-clock')).toHaveText('02:40');
    expect(errors).toEqual([]);
  });

  test('the motion setting is the effects setting, in Settings: Full, Calm and Still', async ({ page, errors }) => {
    await boot(page);
    await up(page);
    for (const [m, pref] of [['still', 'static'], ['calm', 'minimal'], ['full', 'full']]) {
      await key(page, 'Alt+Digit4');
      await page.locator(`#set-fx-${pref}`).click();
      await expect(page.locator(`#set-fx-${pref}`)).toHaveAttribute('aria-pressed', 'true');
      await key(page, 'Alt+Digit1');
      expect((await desk(page)).motion).toBe(m);
      await expect.poll(async () => (await desk(page)).world.motion).toBe(m);
    }
    expect(errors).toEqual([]);
  });

  test('a unit finished since the sign last said so: COMPLETE once, and Enter starts the next unit', async ({ page, errors }) => {
    const all = await (async () => { await boot(page); return written(page); })();
    const firstUnit = all.filter(l => l.g === all[0].g).map(l => l.id);
    const next = all.find(l => l.g !== all[0].g);
    await key(page, 'Alt+Digit2');                                                    // this page's desk holds: two live cities at full HD are more than one graphics card likes
    const ctx = await page.context().browser().newContext({ viewport: { width: 1440, height: 900 }, baseURL: page.url().replace(/\/index\.html.*$/, '') });
    const p2 = await ctx.newPage();
    const errs = [];
    p2.on('pageerror', e => errs.push(e.message));
    p2.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await seed(p2, { done: firstUnit, mimei: 1, unitsSeen: [] });
    await boot(p2);
    await up(p2);
    let s = await shown(p2);
    expect(s.kind).toBe('complete');
    expect(s.lines.slice(0, 2)).toEqual(['UNIT I', 'COMPLETE']);
    expect(s.id).toBe(next.id);
    await expect(p2.locator('#cr-sign')).toHaveAccessibleName(new RegExp(`^Unit I complete\\. Next: unit II`));
    await p2.reload();
    await p2.waitForFunction(() => window.ossuary && !document.body.classList.contains('booting'));
    await up(p2);
    s = await shown(p2);
    expect(s.kind, 'only once').toBe('begin');
    expect(s.id).toBe(next.id);
    await key(p2, 'Enter');
    await expect.poll(() => activeWs(p2), { timeout: 12000 }).toBe(2);
    await expect(p2.locator('#st-scroll h1')).toContainText(next.title);
    expect(errs).toEqual([]);
    await ctx.close();
    expect(errors).toEqual([]);
  });

  test('an older save moves to MIMEI once: sound on, finished units do not all say COMPLETE', async ({ page, errors }) => {
    await seed(page, { done: ['1.0'], sound: false, rice: 'ossuary' });
    await boot(page);
    await up(page);
    const store = await page.evaluate(() => JSON.parse(localStorage.getItem('ossuary-1')));
    expect(store.mimei).toBe(1);
    expect(store.sound).toBe(true);
    expect(store.unitsSeen).toEqual(['g1']);
    expect(store.done).toEqual(['1.0']);
    const s = await shown(page);
    expect(s.kind).toBe('begin');
    expect(s.id).toBe('2.1');
    expect(errors).toEqual([]);
  });

  test('a luauOS save is carried over to ossuary-1 and kept', async ({ page, errors }) => {
    await page.addInitScript(() => {
      if (sessionStorage.getItem('seeded')) return;
      sessionStorage.setItem('seeded', '1');
      localStorage.clear();
      localStorage.setItem('luauos-1', JSON.stringify({ done: ['1.0'], rice: 'komorebi', wall: 'devroom' }));
    });
    await boot(page);
    const store = await page.evaluate(() => ({
      next: JSON.parse(localStorage.getItem('ossuary-1')),
      old: localStorage.getItem('luauos-1'),
    }));
    expect(store.next.done).toEqual(['1.0']);
    expect(store.next.rice).toBe('ossuary');
    expect(store.next.wall).toBe(null);
    expect(store.old).not.toBeNull();                    // a rollback still finds it
    await up(page);
    expect((await shown(page)).id).toBe('2.1');
    expect(errors).toEqual([]);
  });

  test('tonight counts while a lesson is open and in use, not while the desk is up', async ({ page, errors }) => {
    await boot(page, { hash: '#/2.1' });
    expect(await activeWs(page)).toBe(2);
    await page.mouse.move(500, 500);
    await page.mouse.down(); await page.mouse.up();
    const tick = dt => page.evaluate(async dt => { const n = await import('/src/core/nights.js'); n.tick(Date.now() + dt); return n.nightsReport(); }, dt);
    const a = await tick(20000);
    expect(a.tonight).toBeGreaterThanOrEqual(19);
    await key(page, 'Alt+Digit1');
    const b = await tick(60000);
    expect(b.tonight, 'the desk is not study').toBe(a.tonight);
    /* Settings changes the goal (the desk shows no goal any more) */
    await key(page, 'Alt+Digit4');
    await page.locator('#set-goal-30').click();
    await expect(page.locator('#set-goal-30')).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => window.ossuary.state.goalMins)).toBe(30);
    await expect(page.locator('#cr-goal-n')).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test('the desk keys stay out of the launcher, and m opens the manual for the lesson on the sign', async ({ page, errors }) => {
    await boot(page);
    await up(page);
    const all = await written(page);
    await key(page, 'Alt+Enter');
    await expect(page.locator('#launcher')).toBeVisible();
    await key(page, 'ArrowRight');
    expect((await shown(page)).id, 'the launcher has the keys').toBe(all[0].id);
    await key(page, 'Escape');
    await expect(page.locator('#launcher')).toBeHidden();
    await key(page, 'ArrowRight');
    await key(page, 'm');
    expect(await activeWs(page)).toBe(3);
    await expect(page.locator('#win-man')).toBeVisible();
    const sheet = await page.evaluate(async id => (await import('/src/data/course.js')).cheatFor(id).id, all[1].id);
    expect(await page.evaluate(() => window.ossuary.state.last), 'the cheatsheet of the lesson on the sign').toBe(sheet);
    expect(errors).toEqual([]);
  });

  test('without the city the sign is a plain button that still opens the lesson', async ({ page, errors }) => {
    await page.route('**/src/desk/city.js', route => route.fulfill({ status: 200, contentType: 'text/javascript', body: 'throw new Error("no city tonight");' }));
    await boot(page);
    await expect(page.locator('#desk')).toHaveClass(/no-world/);
    await expect(page.locator('#cr-sign')).toBeVisible();
    await expect(page.locator('#cr-sign')).toContainText('Begin 1.0, Set up Roblox Studio');
    await page.locator('#cr-sign').click();
    await expect.poll(() => activeWs(page), { timeout: 12000 }).toBe(2);
    expect(errors).toEqual([]);
  });

  for (const [w, h] of [[1280, 800], [1366, 768], [1440, 900], [1600, 1000], [1920, 1080], [900, 700]]) {
    test(`nothing meets or clips at ${w}×${h}`, async ({ page, errors }) => {
      await page.setViewportSize({ width: w, height: h });
      await boot(page);
      await up(page);
      await page.evaluate(() => document.fonts.ready);
      await key(page, 'Escape');
      await expect.poll(() => menuOpacity(page)).toBeGreaterThan(.95);
      const g = await page.evaluate(() => {
        const r = s => { const b = document.querySelector(s).getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; };
        return { tl: r('#desk .m.tl'), hud: r('#desk .cr-hud'), vw: innerWidth, vh: innerHeight };
      });
      const wd = (await desk(page)).world, f = wd.face;
      const face = { l: Math.min(...f.map(p => p[0])), r: Math.max(...f.map(p => p[0])), t: Math.min(...f.map(p => p[1])), b: Math.max(...f.map(p => p[1])) };
      const bracket = { l: wd.br[0], t: wd.br[1], r: wd.br[2], b: wd.br[3] };
      const meet = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
      const blocks = { tl: g.tl, hud: g.hud };
      for (const [k, b] of Object.entries(blocks)) {
        expect(b.l, `${k} left`).toBeGreaterThanOrEqual(0);
        expect(b.t, `${k} top`).toBeGreaterThanOrEqual(0);
        expect(b.r, `${k} right`).toBeLessThanOrEqual(g.vw);
        expect(b.b, `${k} bottom`).toBeLessThanOrEqual(g.vh);
      }
      const names = Object.keys(blocks);
      for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) {
        expect(meet(blocks[names[i]], blocks[names[j]]), `${names[i]} meets ${names[j]}`).toBe(false);
      }
      /* the lesson's button is the name and the bracket on the unit's window: each is clear of every corner, and whole */
      for (const [what, box] of [['name', face], ['bracket', bracket]]) {
        for (const k of names) expect(meet(box, blocks[k]), `the lesson's ${what} meets ${k}`).toBe(false);
        expect(box.l, `${what} left`).toBeGreaterThanOrEqual(0);
        expect(box.t, `${what} top`).toBeGreaterThanOrEqual(0);
        expect(box.r, `${what} right`).toBeLessThanOrEqual(g.vw);
        expect(box.b, `${what} bottom`).toBeLessThanOrEqual(g.vh);
      }
      expect(errors).toEqual([]);
    });
  }
});
