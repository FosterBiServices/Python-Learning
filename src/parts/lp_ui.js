/* Learn Python for Data: the page. Lessons come from lp_lessons.js, their outputs from lp_outputs.js (made by running
   the code), the practice files from lp_data.js. Progress is a list of finished lesson ids in localStorage. */
(function () {
  'use strict';
  const L = window.LP_LESSONS, O = window.LP_OUT, D = window.LP_DATA;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const KEY = 'lpy.';
  const load = (k, d) => { try { const v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const keep = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { /* private mode: progress isn't kept */ } };
  let done = new Set(load('done', []).filter(x => typeof x === 'string'));
  const byId = id => L.find(l => l.id === id), inLevel = lv => L.filter(l => l.level === lv);
  const number = l => L.indexOf(l) + 1;

  /* a small Python highlighter: strings, comments, keywords */
  const KW = 'def|return|if|elif|else|for|while|in|not|and|or|import|from|as|raise|True|False|None|lambda|is|continue|break|with|try|except|pass';
  const RX = new RegExp('("""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\')|(#[^\\n]*)|([rfbRFB]{0,2}"(?:\\\\.|[^"\\\\\\n])*"|[rfbRFB]{0,2}\'(?:\\\\.|[^\'\\\\\\n])*\')|\\b(' + KW + ')\\b|([^#"\'\\w]+|\\w+)', 'g');
  const hl = code => code.replace(RX, (m, doc, com, str, kw) => doc || str ? '<span class="tok-str">' + esc(m) + '</span>' : com ? '<span class="tok-com">' + esc(m) + '</span>' : kw ? '<span class="tok-kw">' + esc(m) + '</span>' : esc(m));
  const codeBox = (code, label, id) => '<div class="code"><div class="cb"><span>' + esc(label || 'Python') + '</span><button type="button" class="btn" data-copy="' + esc(id) + '">Copy</button></div><pre>' + hl(code) + '</pre></div>';
  const outBox = (o, err) => '<div class="out' + (err ? ' err' : '') + '"><div class="ol">' + (err ? 'You’ll see an error ending with' : 'You should see') + '</div><pre>' + esc(o.out || '(nothing printed)') + '</pre></div>'
    + (o.out3 ? '<details class="v3"><summary>pandas ' + esc(O.pandas3.split('.')[0]) + ' shows this a little differently</summary><pre>' + esc(o.out3) + '</pre></details>' : '');
  const copies = {};

  function download(name, text, type) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  /* the lesson as a Jupyter notebook: the why as text, every step as a cell, then the exercise to fill in */
  function notebook(l) {
    const md = s => ({ cell_type: 'markdown', metadata: {}, source: s.split('\n').map((x, i, a) => x + (i < a.length - 1 ? '\n' : '')) });
    const py = s => ({ cell_type: 'code', metadata: {}, execution_count: null, outputs: [], source: s.split('\n').map((x, i, a) => x + (i < a.length - 1 ? '\n' : '')) });
    const cells = [md('# ' + number(l) + '. ' + l.title + '\n\n' + l.why + '\n\nYou’ll learn:\n' + l.learn.map(x => '- ' + x).join('\n') + (l.files ? '\n\nPut ' + l.files.join(' and ') + ' in the same folder as this notebook.' : ''))];
    l.steps.forEach((s, i) => { cells.push(md('## ' + (i + 1) + '. ' + s.title + '\n\n' + s.text + (s.error ? '\n\n*This one stops with an error on purpose.*' : ''))); cells.push(py(s.code)); });
    cells.push(md('## Exercise\n\n' + l.exercise.task + '\n\nHint: ' + l.exercise.hint), py(l.exercise.start.replace(/\n+$/, '')));
    return JSON.stringify({ cells, metadata: { kernelspec: { display_name: 'Python 3', language: 'python', name: 'python3' }, language_info: { name: 'python' } }, nbformat: 4, nbformat_minor: 4 }, null, 1);
  }

  /* ---------- home ---------- */
  function home() {
    $('crumbs').innerHTML = '';
    const next = L.find(l => !done.has(l.id));
    const level = ([lv, name, sub]) => {
      const ls = inLevel(lv), soon = L.soon.filter(s => s[0] === lv), n = ls.filter(l => done.has(l.id)).length, all = ls.length + soon.length;
      return '<section class="card level" aria-labelledby="lv-' + lv + '"><h2 id="lv-' + lv + '">' + esc(name) + ' <span class="sub">' + n + ' of ' + all + ' done</span></h2><p class="sub">' + esc(sub) + '</p>'
        + '<div class="bar" role="img" aria-label="' + n + ' of ' + all + ' lessons done"><i style="width:' + (all ? Math.round(n / all * 100) : 0) + '%"></i></div><ul class="lessons">'
        + ls.map(l => '<li class="' + (done.has(l.id) ? 'done' : '') + '"><a href="#/' + l.id + '"><span class="num" aria-hidden="true">' + (done.has(l.id) ? '✓' : number(l)) + '</span><span class="t">' + esc(l.title) + (done.has(l.id) ? '<span class="sr"> (done)</span>' : '') + '</span><span class="m">' + l.minutes + ' min</span></a></li>').join('')
        + soon.map(s => '<li><span class="soon"><span class="num" aria-hidden="true">·</span><span class="t">' + esc(s[1]) + '</span><span class="m">coming soon</span></span></li>').join('') + '</ul></section>';
    };
    $('view').innerHTML = '<section class="card"><h2>How it works</h2><div class="howto">'
      + '<div><b class="n">1</b><p>Open Jupyter (or VS Code, or a Databricks notebook) and put the <b>practice files</b> in the same folder as your notebook.</p></div>'
      + '<div><b class="n">2</b><p>In each lesson, read a step, <b>type or copy the code</b> and run it. Compare what you get with “You should see”.</p></div>'
      + '<div><b class="n">3</b><p>Answer the <b>“What will this print?”</b> questions before you run them, then do the <b>exercise</b> yourself. The hint and solution are there if you need them.</p></div></div>'
      + '<div class="btnrow">' + Object.keys(D.files).map(f => '<button type="button" class="btn" data-file="' + esc(f) + '">Download ' + esc(f) + '</button>').join('')
      + (next ? '<a class="btn primary" href="#/' + next.id + '">' + (done.size ? 'Continue: ' : 'Start: ') + number(next) + '. ' + esc(next.title) + '</a>' : '') + '</div></section>'
      + '<div class="levels">' + L.LEVELS.map(level).join('') + '</div>';
  }

  /* ---------- a lesson ---------- */
  function lesson(l) {
    const o = O.lessons[l.id], i = L.indexOf(l), nxt = L[i + 1], prev = L[i - 1], lv = L.LEVELS.find(x => x[0] === l.level);
    $('crumbs').innerHTML = '<a href="#/">All lessons</a> › ' + esc(lv[1]) + ' › ' + esc(l.title);
    const steps = l.steps.map((s, k) => { copies[l.id + 's' + k] = s.code; return '<li class="lstep"><div class="sh"><b>' + (k + 1) + '</b><h3>' + esc(s.title) + '</h3></div><p>' + esc(s.text) + '</p>' + codeBox(s.code, 'Step ' + (k + 1), l.id + 's' + k) + outBox(o.steps[k], s.error) + '</li>'; }).join('');
    const quiz = l.quiz.map((q, k) => {
      const opts = [q.answer].concat(q.wrong), order = opts.map((x, j) => j).sort((a, b) => ((a * 7 + k * 3 + l.id.length) % 5) - ((b * 7 + k * 3 + l.id.length) % 5));   // the same order every time, not always first
      return '<div class="q" data-q="' + k + '">' + codeBox(q.code, 'Question ' + (k + 1), l.id + 'q' + k) + '<fieldset><legend>' + esc(q.q) + '</legend>'
        + order.map(j => '<label><input type="radio" name="' + l.id + 'q' + k + '" value="' + j + '"><pre>' + esc(opts[j]) + '</pre></label>').join('') + '</fieldset>'
        + '<div class="btnrow"><button type="button" class="btn" data-check="' + k + '">Check</button></div><div class="qmsg" aria-live="polite"></div></div>';
    }).join('');
    copies[l.id + 'start'] = l.exercise.start; copies[l.id + 'sol'] = l.exercise.solution;
    $('view').innerHTML = '<section class="card lhead"><span class="pill">' + esc(lv[1]) + ' · lesson ' + number(l) + '</span><h2>' + esc(l.title) + '</h2>'
      + '<div class="meta"><span>About ' + l.minutes + ' minutes</span>' + (done.has(l.id) ? '<span class="msg ok">✓ Done</span>' : '') + '</div>'
      + '<p>' + esc(l.why) + '</p><h3>You’ll learn</h3><ul class="learn">' + l.learn.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>'
      + '<div class="btnrow">' + (l.files || []).map(f => '<button type="button" class="btn" data-file="' + esc(f) + '">Download ' + esc(f) + '</button>').join('')
      + '<button type="button" class="btn" data-nb="' + l.id + '">Download this lesson as a notebook (.ipynb)</button></div></section>'
      + '<section class="card" aria-labelledby="h-steps"><h2 id="h-steps">Step by step</h2><ol class="steps">' + steps + '</ol></section>'
      + '<section class="card quiz" aria-labelledby="h-quiz"><h2 id="h-quiz">What will this print?</h2><p>Decide before you run it, then run it to see.' + (l.files ? ' These use the variables from the steps above, so run those first.' : '') + '</p>' + quiz + '</section>'
      + '<section class="card ex" aria-labelledby="h-ex"><h2 id="h-ex">Your turn</h2><p>' + esc(l.exercise.task) + '</p>' + codeBox(l.exercise.start.replace(/\n+$/, ''), 'Start from this', l.id + 'start')
      + '<label for="mine"><b>Paste what your code printed</b> and the page will compare it.</label><textarea id="mine" spellcheck="false" placeholder="your output"></textarea>'
      + '<div class="btnrow"><button type="button" class="btn primary" id="compare">Compare</button><button type="button" class="btn" id="hint" aria-expanded="false">Show a hint</button><button type="button" class="btn" id="sol" aria-expanded="false">Show the solution</button></div>'
      + '<div id="exMsg" aria-live="polite"></div><div class="reveal" id="hintBox" hidden><p><b>Hint:</b> ' + esc(l.exercise.hint) + '</p></div>'
      + '<div class="reveal" id="solBox" hidden>' + codeBox(l.exercise.solution, 'A solution (yours can differ and still be right)', l.id + 'sol') + outBox(o.exercise) + '</div></section>'
      + '<section class="card" aria-labelledby="h-mis"><h2 id="h-mis">Common mistakes</h2><ul class="learn">' + l.mistakes.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>'
      + '<h3>Now you can…</h3><p>' + esc(l.done) + '</p></section>'
      + '<nav class="lnav" aria-label="Lessons">' + (prev ? '<a class="btn" href="#/' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<a class="btn" href="#/">← All lessons</a>')
      + '<button type="button" class="btn ' + (done.has(l.id) ? 'done' : '') + '" id="markDone" aria-pressed="' + done.has(l.id) + '">' + (done.has(l.id) ? '✓ Done' : 'Mark as done') + '</button>'
      + (nxt ? '<a class="btn primary" href="#/' + nxt.id + '">' + esc(nxt.title) + ' →</a>' : '<a class="btn primary" href="#/">All lessons</a>') + '</nav>';

    $('hint').onclick = () => { const b = $('hintBox'); b.hidden = !b.hidden; $('hint').setAttribute('aria-expanded', String(!b.hidden)); };
    $('sol').onclick = () => { const b = $('solBox'); b.hidden = !b.hidden; $('sol').setAttribute('aria-expanded', String(!b.hidden)); $('sol').textContent = b.hidden ? 'Show the solution' : 'Hide the solution'; };
    $('compare').onclick = () => {
      const norm = t => String(t).replace(/\r/g, '').split('\n').map(x => x.replace(/\s+$/, '')).join('\n').replace(/^\n+|\n+$/g, '');
      const mine = norm($('mine').value), want = [o.exercise.out, o.exercise.out3].filter(Boolean).map(norm);
      $('exMsg').innerHTML = !mine ? '<p class="msg warn">Paste what your code printed first.</p>' : want.indexOf(mine) >= 0
        ? '<p class="msg ok">✓ That matches. Nicely done.' + (done.has(l.id) ? '' : ' Mark the lesson as done below when you’re ready.') + '</p>'
        : '<p class="msg err">Not quite: it differs from what the solution prints. Check the numbers and spacing, look at the hint, or compare with the solution.</p>';
    };
    $('markDone').onclick = () => { if (done.has(l.id)) done.delete(l.id); else done.add(l.id); keep('done', Array.from(done)); lesson(l); $('markDone').focus(); };
  }
  function checkQuiz(l, k) {
    const q = l.quiz[k], box = document.querySelector('[data-q="' + k + '"]'), picked = box.querySelector('input:checked'), msg = box.querySelector('.qmsg');
    if (!picked) { msg.innerHTML = '<p class="msg warn">Choose an answer first.</p>'; return; }
    box.querySelectorAll('label').forEach(x => x.classList.remove('right', 'wrong'));
    const right = picked.value === '0';
    picked.closest('label').classList.add(right ? 'right' : 'wrong');
    const tries = Number(box.dataset.tries || 0) + (right ? 0 : 1); box.dataset.tries = tries;
    /* a wrong answer gets a nudge first; the reason comes with the right answer, or after two tries */
    msg.innerHTML = '<p class="msg ' + (right ? 'ok' : 'err') + '">' + (right ? '✓ Right. ' + esc(q.explain) : tries < 2 ? 'Not this one. Look again at the code, or run it to see.' : 'Not this one either. Here’s why: ' + esc(q.explain)) + '</p>';
  }

  function route() {
    const id = location.hash.replace(/^#\/?/, ''), l = byId(id);
    if (l) lesson(l); else home();
    document.title = (l ? l.title + ' · ' : '') + 'Learn Python for Data';
    window.scrollTo(0, 0); $('view').focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-copy]'), f = e.target.closest('[data-file]'), nb = e.target.closest('[data-nb]'), ch = e.target.closest('[data-check]');
    if (c) { const text = copies[c.dataset.copy]; const ok = () => { c.textContent = 'Copied'; setTimeout(() => { c.textContent = 'Copy'; }, 1400); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, () => { c.textContent = 'Select and copy'; }); else c.textContent = 'Select and copy'; }
    if (f) download(f.dataset.file, D.files[f.dataset.file], 'text/csv');
    if (nb) { const l = byId(nb.dataset.nb); download(String(number(l)).padStart(2, '0') + '_' + l.title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') + '.ipynb', notebook(l), 'application/json'); }
    if (ch) checkQuiz(byId(location.hash.replace(/^#\/?/, '')), Number(ch.dataset.check));
  });
  $('pdv').textContent = O.pandas;
  window.addEventListener('hashchange', route);
  route();
  window.LP_UI = { notebook };
})();
