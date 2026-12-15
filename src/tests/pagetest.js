/* The page: home and progress, a lesson, the questions, comparing an exercise, the notebook download, the practice
   files, dark mode, 390px, keyboard, no errors. Needs Playwright and Chrome. */
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/npm-tools/node_modules/playwright'); }
const path = require('path'), fs = require('fs');
const L = require('../parts/lp_lessons.js'), O = require('../parts/lp_outputs.js');
const URL0 = 'file://' + path.join(__dirname, '../../index.html');
let fails = 0; const ok = (l, c, x) => { console.log((c ? 'ok   ' : 'FAIL ') + l + (c || x === undefined ? '' : '  ' + JSON.stringify(x).slice(0, 400))); if (!c) fails++; };
(async () => {
  const browser = await pw.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, fs.existsSync('/usr/bin/google-chrome') ? { executablePath: '/usr/bin/google-chrome' } : {}));
  const ctx = await browser.newContext({ viewport: { width: 1300, height: 900 }, acceptDownloads: true }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', e => errors.push(String(e))); page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL0);
  ok('home: three levels and every lesson', (await page.$$('.level')).length === 3 && (await page.$$('.lessons a')).length === L.length);
  ok('home: start points at lesson 1', /Start: 1\. Bring in your own data/.test(await page.textContent('a.btn.primary')));
  const dl = async sel => { const [d] = await Promise.all([page.waitForEvent('download'), page.click(sel)]); const p = await d.path(); return { name: d.suggestedFilename(), text: fs.readFileSync(p, 'utf8') }; };
  const f = await dl('[data-file="orders.csv"]');
  ok('practice file downloads', f.name === 'orders.csv' && /^order_id,customer_id/.test(f.text) && f.text.split('\n').length === 12);
  const [dx] = await Promise.all([page.waitForEvent('download'), page.click('[data-file="orders.xlsx"]')]);
  ok('practice workbook downloads as a real .xlsx', dx.suggestedFilename() === 'orders.xlsx' && fs.readFileSync(await dx.path()).slice(0, 2).toString() === 'PK');
  // your data, in lesson 1
  await page.click('.lessons a[href="#/r1"]'); await page.waitForSelector('#minePanel');
  ok('lesson 1 has the Your data panel and an own-data part waiting for it', await page.isVisible('#minePanel') && await page.isVisible('.ownstate'));
  await page.selectOption('[data-m=kind]', 'excel');
  await page.fill('[data-m=path]', 'C:\\Data\\Sales Report.xlsx'); await page.fill('[data-m=sheet]', 'Data'); await page.fill('[data-m=header]', '3');
  await page.fill('[data-m=head]', 'Order No,Customer,Region,Order Date,Net Amount');
  const readCode = await page.textContent('[data-own="read"] pre');
  ok('the read line follows the panel', readCode.includes('df = pd.read_excel(r"C:\\Data\\Sales Report.xlsx", sheet_name="Data", header=2)'), readCode);
  ok('columns are guessed for each role', (await page.inputValue('[data-role=id]')) === 'Order No' && (await page.inputValue('[data-role=num]')) === 'Net Amount' && (await page.inputValue('[data-role=date]')) === 'Order Date' && (await page.inputValue('[data-role=cat]')) === 'Region');
  await page.selectOption('[data-role=cat]', 'Customer');
  ok('the own-data part uses the file now', await page.isHidden('.ownstate') && (await page.textContent('[data-own="r1"] pre')).includes('read_excel(r"C:\\Data'));
  await page.goto(URL0 + '#/b5'); await page.reload();
  ok('a later lesson uses your file and your columns, after a reload', /read_excel/.test(await page.textContent('[data-own="b5"] pre')) && /df\["Customer"\]/.test(await page.textContent('[data-own="b5"] pre')));
  await page.goto(URL0 + '#/');
  ok('home says which file the lessons use', /Sales Report\.xlsx/.test(await page.textContent('main')));
  // a lesson
  await page.click('.lessons a[href="#/b6"]');
  ok('lesson opens from the list', /Look at a table/.test(await page.textContent('.lhead h2')) && /All lessons/.test(await page.textContent('#crumbs')));
  ok('every step shows its output', (await page.$$('.lstep .out')).length === L.find(l => l.id === 'b6').steps.length);
  ok('a pandas 3 difference is offered where there is one', (await page.$$('.v3')).length === O.lessons.b6.steps.filter(s => s.out3).length && (await page.$$('.v3')).length > 0);
  // a question: wrong, wrong, right
  const q = '[data-q="1"]', ans = L.find(l => l.id === 'b6').quiz[1];
  const pick = async v => { await page.click(q + ' label:has(input[value="' + v + '"])'); await page.click(q + ' [data-check="1"]'); return page.textContent(q + ' .qmsg'); };
  let m = await pick('1'); ok('a wrong answer gets a nudge, not the answer', /Not this one/.test(m) && !m.includes(ans.explain.slice(0, 20)));
  m = await pick('2'); ok('… and the reason after a second try', m.includes(ans.explain.slice(0, 20)));
  m = await pick('0'); ok('the right answer says why', /Right/.test(m) && (await page.$(q + ' label.right')) !== null);
  // the exercise
  await page.fill('#mine', '5\nnope'); await page.click('#compare');
  ok('a wrong output is told apart', /Not quite/.test(await page.textContent('#exMsg')));
  await page.fill('#mine', O.lessons.b6.exercise.out.split('\n').map(x => x + '   ').join('\r\n') + '\n\n'); await page.click('#compare');
  ok('the right output matches, whatever the trailing spaces', /matches/.test(await page.textContent('#exMsg')));
  ok('hint and solution start hidden', await page.isHidden('#hintBox') && await page.isHidden('#solBox'));
  await page.click('#hint'); ok('hint shows on request', await page.isVisible('#hintBox') && (await page.getAttribute('#hint', 'aria-expanded')) === 'true');
  // notebook
  const nb = await dl('[data-nb="b6"]'), j = JSON.parse(nb.text);
  ok('the lesson downloads as a notebook, with your data at the end', nb.name === '02_look_at_a_table.ipynb' && j.nbformat === 4 && j.cells.filter(c => c.cell_type === 'code').length === L.find(l => l.id === 'b6').steps.length + 2 && /read_excel/.test(j.cells[j.cells.length - 1].source.join('')));
  // progress
  await page.click('#markDone');
  ok('mark as done', /Done/.test(await page.textContent('#markDone')) && (await page.getAttribute('#markDone', 'aria-pressed')) === 'true');
  await page.click('.lnav a.btn.primary'); await page.waitForFunction(() => location.hash === '#/b1');
  ok('next lesson', /Values and types/.test(await page.textContent('.lhead h2')));
  await page.goto(URL0 + '#/'); await page.reload();
  ok('progress kept after reload', /1 of 8 done/.test(await page.textContent('#lv-basic')) && (await page.$$('.lessons li.done')).length === 1);
  ok('an unknown address shows the home page', (await page.goto(URL0 + '#/nope'), (await page.$$('.level')).length === 3));
  // keyboard: lessons are links
  await page.focus('.lessons a[href="#/b2"]'); await page.keyboard.press('Enter');
  ok('keyboard opens a lesson', /Lists and dictionaries/.test(await page.textContent('.lhead h2')));
  // every Copy button copies its own code (a question's button once copied "undefined")
  for (const l of L) {
    await page.goto(URL0 + '#/' + l.id);
    const bad = await page.evaluate(() => [...document.querySelectorAll('[data-copy]')].filter(b => { const t = window.LP_UI.copies[b.dataset.copy]; return typeof t !== 'string' || !t || t !== b.closest('.code').querySelector('pre').textContent; }).map(b => b.dataset.copy));
    ok(l.id + ': every Copy button has its code', !bad.length, bad);
  }
  // 390px and dark mode on every lesson
  await page.setViewportSize({ width: 390, height: 800 });
  for (const l of L) {
    await page.goto(URL0 + '#/' + l.id);
    const wide = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(e => !e.closest('pre')).some(e => e.getBoundingClientRect().right > 392));
    ok('390px, ' + l.id + ': nothing wider than the screen outside code boxes', !wide);
  }
  await page.emulateMedia({ colorScheme: 'dark' }); await page.setViewportSize({ width: 1300, height: 900 }); await page.goto(URL0 + '#/b7');
  const low = await page.evaluate(() => {
    const lum = c => { const m = c.match(/[\d.]+/g).map(Number); const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]); };
    const bg = e => { while (e) { const c = getComputedStyle(e).backgroundColor; if (c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c; e = e.parentElement; } return 'rgb(255,255,255)'; };
    return [...document.querySelectorAll('main *')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && e.offsetParent).map(e => { const a = lum(getComputedStyle(e).color), b = lum(bg(e)); return [e.tagName + '.' + e.className, ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(1)]; }).filter(x => x[1] < 3);
  });
  ok('dark mode: no text under contrast 3', !low.length, low.slice(0, 5));
  ok('no script errors', !errors.length, errors);
  await browser.close();
  console.log(fails ? fails + ' FAILED' : 'all passed'); process.exit(fails ? 1 : 0);
})();
