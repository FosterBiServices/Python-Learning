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

  /* ---------- your data: the learner's own file, saved in this browser only (path, column names, roles; never the data) ---------- */
  const MINE0 = { kind: 'csv', path: '', sheet: '', sep: ',', header: 1, encoding: '', head: '', roles: { id: '', cat: '', num: '', date: '' } };
  const m0 = load('mine', {}); let mine = Object.assign({}, MINE0, m0 && typeof m0 === 'object' ? m0 : {}); mine.roles = Object.assign({}, MINE0.roles, mine.roles || {});
  const ROLES = [['id', 'An id or key column', /(^|_|\s)(id|no|nbr|number|code|key)$|^id/i], ['cat', 'A category to group by', /status|region|type|category|tier|segment|group|state|country|department|name/i], ['num', 'A number column', /amount|price|qty|quantity|total|value|cost|sales|revenue|units|count/i], ['date', 'A date column', /date|time|_at$|_on$|day|month/i]];
  const SEPS = [[',', 'Comma ,'], [';', 'Semicolon ;'], ['\\t', 'Tab'], ['|', 'Pipe |']];
  function headCols() {
    const line = String(mine.head || '').replace(/^\uFEFF/, '').split(/\r?\n/).find(x => x.trim()) || '';
    const sep = line.indexOf('\t') >= 0 ? '\t' : [',', ';', '|'].sort((a, b) => line.split(b).length - line.split(a).length)[0];
    return line.split(sep).map(c => c.trim().replace(/^"|"$/g, '')).filter(Boolean);
  }
  function guessRoles() {
    const cols = headCols(), used = new Set();
    ROLES.forEach(([k, , rx]) => { if (mine.roles[k] && cols.indexOf(mine.roles[k]) >= 0) { used.add(mine.roles[k]); return; } const c = cols.find(x => rx.test(x) && !used.has(x)); mine.roles[k] = c || ''; if (c) used.add(c); });
  }
  const pyStr = v => JSON.stringify(String(v));
  const pathLit = p => { const t = String(p || '').trim().replace(/^["']|["']$/g, '').replace(/[\\/]+$/, ''); return t ? (/["\n]/.test(t) ? pyStr(t) : 'r"' + t + '"') : '"' + (mine.kind === 'excel' ? 'your_file.xlsx' : mine.kind === 'parquet' ? 'your_file.parquet' : 'your_file.csv') + '"'; };
  function readLine(name, raw) {
    const h = Number(mine.header) > 1 ? ', header=' + (Number(mine.header) - 1) : '', P = pathLit(mine.path);
    if (mine.kind === 'parquet') return name + ' = pd.read_parquet(' + P + ')' + (raw ? '.astype("string").fillna("")   # Parquet keeps real empties: no words to look for' : '');
    if (mine.kind === 'excel') return name + ' = pd.read_excel(' + P + (mine.sheet.trim() ? ', sheet_name=' + pyStr(mine.sheet.trim()) : '') + h + (raw ? ', keep_default_na=False' : '') + ')';
    return name + ' = pd.read_csv(' + P + (mine.sep && mine.sep !== ',' ? ', sep=' + (mine.sep === '\\t' ? '"\\t"' : pyStr(mine.sep)) : '') + h + (mine.encoding ? ', encoding=' + pyStr(mine.encoding) : '') + (raw ? ', keep_default_na=False' : '') + ')';
  }
  const colTok = k => (mine.roles[k] ? pyStr(mine.roles[k]) : '"your_' + { id: 'id', cat: 'category', num: 'number', date: 'date' }[k] + '_column"');
  const ownCode = tpl => tpl.replace('{READ_LINE}', readLine('df')).replace(/\{PATH\}/g, pathLit(mine.path)).replace('{READ}', 'import pandas as pd\n\n' + readLine('df')).replace('{READ_RAW}', readLine('raw', true)).replace(/\{ID\}/g, colTok('id')).replace(/\{CAT\}/g, colTok('cat')).replace(/\{NUM\}/g, colTok('num')).replace(/\{DATE\}/g, colTok('date'));
  function minePanel() {
    const cols = headCols(), opt = (v, list) => list.map(o => '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('');
    return '<section class="card mine" id="minePanel" aria-labelledby="h-mine"><h2 id="h-mine">Your data</h2><p>Tell the page about one of your own files. It writes the code that reads it, and every lesson gets a “Try it on your data” part that uses it. Only the path and column names are kept, in this browser; your data never leaves your computer.</p>'
      + '<div class="openrow"><button type="button" class="btn primary" id="pickFile">Open a file from your computer</button><input type="file" id="fileIn" accept=".csv,.txt,.tsv,.xlsx,.xlsm,.parquet" hidden>'
      + '<span class="hint">CSV, text or Excel. It’s read in this browser only: nothing is uploaded, and it’s forgotten when you close the tab.</span></div>'
      + '<div id="fileMsg">' + (file ? '<p class="msg ok">Read <b>' + esc(file.name) + '</b>' + (file.excel ? ', sheet ' + esc(mine.sheet) : '') + ': ' + fmt(file.table.rows) + ' rows, ' + file.table.names.length + ' columns. The settings below were filled in from it.</p>' : (mine.path.trim() ? '<p class="hint">Open your file again to see what’s in it (the page doesn’t keep it).</p>' : '')) + '</div>'
      + '<div class="mgrid"><label>File type<select data-m="kind">' + opt(mine.kind, [['csv', 'CSV or text file'], ['excel', 'Excel workbook (.xlsx)'], ['parquet', 'Parquet']]) + '</select></label>'
      + '<label class="wide">Where the file is <span class="hint">the full path, or just the name if it’s next to your notebook. The browser only tells the page the name, so add the folder if the file isn’t next to your notebook.</span><input type="text" data-m="path" value="' + esc(mine.path) + '" placeholder="C:\\Data\\sales.csv" spellcheck="false" autocomplete="off"></label>'
      + (mine.kind === 'excel' ? (file && file.excel ? '<label>Sheet<select data-m="sheet">' + opt(mine.sheet, file.sheets.map(n => [n, n])) + '</select></label>' : '<label>Sheet <span class="hint">empty = the first</span><input type="text" data-m="sheet" value="' + esc(mine.sheet) + '" placeholder="Sheet1" spellcheck="false"></label>') : '')
      + (mine.kind === 'csv' ? '<label>Separator<select data-m="sep">' + opt(mine.sep, SEPS) + '</select></label><label>Text encoding<select data-m="encoding">' + opt(mine.encoding, [['', 'Standard (UTF-8)'], ['cp1252', 'Windows (cp1252): try if you get UnicodeDecodeError']]) + '</select></label>' : '')
      + (mine.kind !== 'parquet' ? '<label>Column names are on row <input type="number" min="1" max="100" data-m="header" value="' + esc(mine.header) + '"></label>' : '') + '</div>'
      + '<label class="wide">Your column names <span class="hint">paste the first row of your file, or print(list(df.columns)) and paste that</span><textarea data-m="head" rows="2" spellcheck="false" placeholder="order_id,customer_id,order_date,amount,status,region">' + esc(mine.head) + '</textarea></label>'
      + (cols.length ? '<div class="mgrid">' + ROLES.map(([k, label]) => '<label>' + esc(label) + '<select data-role="' + k + '"><option value="">(none)</option>' + cols.map(c => '<option' + (c === mine.roles[k] ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select></label>').join('') + '</div>' : '')
      + '<div class="ownread"></div></section>';
  }
  function refreshOwn() {
    document.querySelectorAll('[data-own]').forEach(b => { const id = b.dataset.own, l = byId(id), code = id === 'read' ? 'import pandas as pd\n\n' + readLine('df') + '\nprint(df.shape)' : ownCode(l.own.code); copies['own' + id] = code; b.querySelector('pre').innerHTML = hl(code); });
    document.querySelectorAll('.ownstate').forEach(x => { x.hidden = !!mine.path.trim(); });
  }
  function saveMine() { keep('mine', mine); }

  /* ---------- your file, read in this browser (lp_own.js, lp_xlsx.js): never uploaded, never saved ---------- */
  const W = window.LP_OWN, XL = window.DFR_XLSX;
  let file = null;   // { name, excel, book, sheets, rows, table, prof }
  const fmt = n => Number(n).toLocaleString('en-US');
  async function openFile(f) {
    const msg = t => { const m = document.getElementById('fileMsg'); if (m) m.innerHTML = t; };
    msg('<p class="msg info">Reading ' + esc(f.name) + '…</p>');
    const ext = (f.name.split('.').pop() || '').toLowerCase();
    try {
      if (/^(xlsx|xlsm)$/.test(ext)) {
        const src = { name: f.name, size: f.size, read: async (a, b) => new Uint8Array(await f.slice(a, b).arrayBuffer()) };
        const book = await XL.open(src), sheets = book.sheets.filter(x => !x.type || x.type === 'worksheet').map(x => x.name);
        file = { name: f.name, excel: true, book, sheets };
        mine.kind = 'excel'; mine.sheet = sheets.indexOf(mine.sheet) >= 0 ? mine.sheet : sheets[0];
        await readSheet(true);
      } else if (/^(csv|txt|tsv|dat)$/.test(ext)) {
        const d = W.decode(new Uint8Array(await f.arrayBuffer())), sep = W.guessSep(d.text), rows = W.parseCsv(d.text, sep).filter(r => r.some(v => v.trim() !== ''));   // read_csv skips empty lines, and header= counts without them
        file = { name: f.name, excel: false, rows };
        Object.assign(mine, { kind: 'csv', sep: sep === '\t' ? '\\t' : sep, encoding: d.encoding, header: W.headerRow(rows) + 1 });
        settle();
      } else if (ext === 'parquet') { file = null; mine.kind = 'parquet'; msg('<p class="msg warn">The page can’t look inside a Parquet file. Its code still works: type the column names below.</p>'); }
      else { msg('<p class="msg err">That isn’t a CSV, text or Excel (.xlsx) file. An old .xls needs saving as .xlsx first.</p>'); return; }
      const base = String(mine.path || '').split(/[\\/]/).pop();
      if (base !== f.name) mine.path = f.name;   // the browser only gives the file's name; the folder is the learner's to add
      saveMine(); redrawPanel(); refreshFacts();
    } catch (e) { file = null; msg('<p class="msg err">Couldn’t read ' + esc(f.name) + ': ' + esc(e.message) + '</p>'); }
  }
  async function readSheet(findHeader) {
    const i = file.book.sheets.findIndex(x => x.name === mine.sheet), rows = [];
    /* rows kept at their Excel row numbers (empty rows included), because pandas' header= counts every row of the sheet */
    await XL.read(file.book, i < 0 ? 0 : i, { header: false, onHeader: () => {}, onBatch: b => { for (let k = 0; k < b.n; k++) rows[b.rowNos[k] - 1] = b.cols.map(c => (c[k] == null ? '' : c[k])); } });
    for (let k = 0; k < rows.length; k++) if (!rows[k]) rows[k] = [];
    file.rows = rows; if (findHeader) mine.header = W.headerRow(rows) + 1;
    settle();
  }
  function settle() {
    file.table = W.table(file.rows, Math.max(0, Number(mine.header) - 1)); file.prof = W.profile(file.table, file.excel);
    mine.head = file.table.names.join(','); const r = W.roles(file.prof); Object.keys(r).forEach(k => { mine.roles[k] = r[k]; });
  }
  const tbl = (head, rows) => '<div class="tscroll"><table class="facts"><thead><tr>' + head.map(h => '<th scope="col">' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + esc(typeof c === 'string' && c !== c.trim() ? '"' + c + '"' : c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const colOf = k => file && file.table.names.indexOf(mine.roles[k]);
  /* what the learner's file holds, for each lesson's "Try it on your data" */
  function facts(id) {
    if (!file) return '';
    const t = file.table, P = file.prof, X = file.excel, ci = k => (colOf(k) >= 0 ? t.cols[colOf(k)] : null), role = k => mine.roles[k];
    const out = [];
    const shape = '<p>Your file has <b>' + fmt(t.rows) + ' rows</b> and <b>' + t.names.length + ' columns</b>, so <span class="mono">df.shape</span> is (' + t.rows + ', ' + t.names.length + ').</p>';
    if (id === 'r1') out.push(shape, tbl(t.names, t.cols[0] ? t.cols[0].slice(0, 5).map((_, r) => t.cols.map(c => c[r])) : []));
    else if (id === 'b6') { out.push(shape, '<p>The type pandas gives each column, and how many values it will treat as missing:</p>', tbl(['column', 'type', 'missing', 'different values'], P.map(p => [p.name, p.dtype, fmt(p.missing), fmt(p.distinct)])));
      if (ci('cat')) out.push('<p>Most common values of ' + esc(role('cat')) + ':</p>', tbl([role('cat'), 'rows'], W.counts(ci('cat'), X, 8).map(([v, n]) => [v, fmt(n)]))); }
    else if (id === 'b1') { const txt = P.filter(p => p.dtype === 'object'); out.push('<p>Columns pandas reads as text (<span class="mono">object</span>): ' + (txt.length ? txt.map(p => '<b>' + esc(p.name) + '</b>' + (p.numShare >= 0.8 ? ' (looks like numbers)' : p.dateShare >= 0.8 ? ' (looks like dates)' : '')).join(', ') : 'none') + '.</p>');
      const idc = ci('id'); if (idc && idc.some(v => /^0\d/.test(String(v).trim()))) out.push('<p class="msg warn">' + esc(role('id')) + ' has values with leading zeros: read it as text (dtype=str), or 00123 becomes 123.</p>'); }
    else if (id === 'b3' || id === 'i8') { const miss = P.filter(p => p.missing); out.push(miss.length ? tbl(['column', 'missing'], miss.map(p => [p.name, fmt(p.missing)])) : '<p>No missing values in any column.</p>');
      if (id === 'i8') { const w = P.filter(p => p.naWords); out.push(w.length ? '<p>Of those, these were words in the file that pandas turns into missing (“N/A”, “null”…): ' + w.map(p => esc(p.name) + ' ' + fmt(p.naWords)).join(', ') + '.</p>' : '<p>None of the missing values were words like “N/A”: they were empty in the file.</p>'); } }
    else if (id === 'b5') { const c = ci('cat'); if (c) { const sp = c.filter(v => v !== v.trim() && v.trim() !== '').length, raw = new Set(c.filter(v => v.trim())), clean = new Set(c.filter(v => v.trim()).map(v => v.trim().toLowerCase()));
      out.push('<p>' + esc(role('cat')) + ': <b>' + fmt(sp) + '</b> value(s) with spaces around them; <b>' + fmt(raw.size) + '</b> different values as written, <b>' + fmt(clean.size) + '</b> once spaces and capitals are cleaned.</p>'); } }
    else if (id === 'i9' || id === 'i13') { [['num', W.notNumbers, 'numbers'], ['date', W.notDates, 'dates']].forEach(([k, f, what]) => { const c = ci(k); if (!c) return; const bad = f(c, X), ex = Array.from(new Set(bad)).slice(0, 5);
      out.push('<p>' + esc(role(k)) + ': <b>' + fmt(bad.length) + '</b> value(s) that aren’t ' + what + (ex.length ? ', for example ' + ex.map(v => '<span class="mono">' + esc(v) + '</span>').join(', ') : '') + '.</p>'); }); }
    else if (id === 'i10') { const g = W.groupSum(t, role('cat'), role('num'), X, 10); if (g.length) out.push('<p>Rows and total of ' + esc(role('num')) + ' per ' + esc(role('cat')) + ', biggest first (numbers written as text counted where they can be read):</p>', tbl([role('cat'), 'rows', 'total'], g.map(e => [e.key, fmt(e.rows), e.total.toLocaleString('en-US', { maximumFractionDigits: 2 })]))); }
    else if (id === 'i11' || id === 'i12') { const c = ci('id'); if (c) { const p = P[colOf('id')], trimmed = c.map(v => v.trim()).filter(v => v), rep = trimmed.length - new Set(trimmed).size;
      out.push('<p>' + esc(role('id')) + ' is read as <span class="mono">' + p.dtype + '</span>. ' + (p.unique ? 'Every row has its own value: it’s unique.' : '<b>' + fmt(rep) + '</b> repeated value(s) once spaces are trimmed, and ' + fmt(p.missing) + ' empty.') + '</p>'); } }
    else if (id === 'i16') { const c = ci('id'); if (c) { const keys = new Set(c.filter(v => !W.missing(v, X)).map(v => v.trim())); out.push('<p>' + fmt(t.rows) + ' rows hold ' + fmt(keys.size) + ' different ' + esc(role('id')) + ' values, so the latest-row step keeps about ' + fmt(keys.size + (c.some(v => W.missing(v, X)) ? 1 : 0)) + ' rows.</p>'); } }
    else out.push(shape);
    return '<div class="ownfacts"><h3>What the page found in your file</h3>' + out.join('') + '<p class="hint">Worked out by this page from ' + esc(file.name) + (file.excel ? ', sheet ' + esc(mine.sheet) : '') + '. When you run the code in Jupyter, its output should tell the same story.</p></div>';
  }
  function refreshFacts() { document.querySelectorAll('[data-facts]').forEach(b => { b.innerHTML = facts(b.dataset.facts); }); document.querySelectorAll('.ownstate').forEach(x => { x.hidden = !!mine.path.trim(); }); }
  const byId = id => L.find(l => l.id === id), inLevel = lv => L.filter(l => l.level === lv);
  const number = l => L.indexOf(l) + 1;

  /* a small Python highlighter: strings, comments, keywords */
  const KW = 'def|return|if|elif|else|for|while|in|not|and|or|import|from|as|raise|True|False|None|lambda|is|continue|break|with|try|except|pass';
  const RX = new RegExp('("""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\')|(#[^\\n]*)|([rfbRFB]{0,2}"(?:\\\\.|[^"\\\\\\n])*"|[rfbRFB]{0,2}\'(?:\\\\.|[^\'\\\\\\n])*\')|\\b(' + KW + ')\\b|([^#"\'\\w]+|\\w+)', 'g');
  const hl = code => code.replace(RX, (m, doc, com, str, kw) => doc || str ? '<span class="tok-str">' + esc(m) + '</span>' : com ? '<span class="tok-com">' + esc(m) + '</span>' : kw ? '<span class="tok-kw">' + esc(m) + '</span>' : esc(m));
  const codeBox = (code, label, id) => (code ? (copies[id] = code) : 0, '') + '<div class="code"><div class="cb"><span>' + esc(label || 'Python') + '</span><button type="button" class="btn" data-copy="' + esc(id) + '">Copy</button></div><pre>' + hl(code) + '</pre></div>';
  const outBox = (o, err) => '<div class="out' + (err ? ' err' : '') + '"><div class="ol">' + (err ? 'You’ll see an error ending with' : o.varies ? 'You’ll see your own folder, something like' : 'You should see') + '</div><pre>' + esc(o.out || '(nothing printed)') + '</pre></div>'
    + (o.out3 ? '<details class="v3"><summary>pandas ' + esc(O.pandas3.split('.')[0]) + ' shows this a little differently</summary><pre>' + esc(o.out3) + '</pre></details>' : '');
  const copies = {};

  /* Copy: the clipboard API where the browser allows it, else the older copy command, else select the code so Ctrl+C works.
     Work PCs and pages opened from a file often refuse the first; the code is never left as "undefined". */
  function copyCode(btn) {
    const box = btn.closest('.code'), pre = box && box.querySelector('pre'), text = copies[btn.dataset.copy] != null ? copies[btn.dataset.copy] : (pre ? pre.textContent : '');
    const said = t => { btn.textContent = t; clearTimeout(btn._t); btn._t = setTimeout(() => { btn.textContent = 'Copy'; }, 2200); };
    const old = () => {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px'; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove(); btn.focus();
      if (ok) return said('Copied');
      if (pre) { const r = document.createRange(); r.selectNodeContents(pre); const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); }
      said('Selected: press Ctrl+C');
    };
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) navigator.clipboard.writeText(text).then(() => said('Copied'), old); else old();
  }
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
    if (l.own) cells.push(md('## Try it on your data\n\n' + l.own.text), py(ownCode(l.own.code)));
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
      + '<div class="btnrow">' + Object.keys(D.files).concat(Object.keys(O.files)).map(f => '<button type="button" class="btn" data-file="' + esc(f) + '">Download ' + esc(f) + '</button>').join('')
      + (next ? '<a class="btn primary" href="#/' + next.id + '">' + (done.size ? 'Continue: ' : 'Start: ') + number(next) + '. ' + esc(next.title) + '</a>' : '') + '</div></section>'
      + '<section class="card"><h2>Your data</h2><p>' + (mine.path.trim() ? 'Lessons use <span class="mono">' + esc(mine.path) + '</span> in their “Try it on your data” parts. <a href="#/r1">Change it in lesson 1</a>.' : 'Bring in one of your own files in <a href="#/r1">lesson 1</a>, and every lesson gets a part that runs on it.') + '</p></section>'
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
      + (l.id === 'r1' ? minePanel() : '')
      + (l.own ? '<section class="card own" aria-labelledby="h-own"><h2 id="h-own">Try it on your data</h2><p>' + esc(l.own.text) + ' Run it in Jupyter' + (file ? ', then compare what it prints with what the page found in your file, below.' : '. To see what your file holds before you run it, open the file in <a href="#/r1">lesson 1</a>.') + '</p>'
        + '<p class="msg info ownstate"' + (mine.path.trim() ? ' hidden' : '') + '>' + (l.id === 'r1' ? 'Fill in “Your data” above and this code uses your file.' : 'Set up your file in <a href="#/r1">lesson 1, Your data</a>, and this code uses your file and columns.') + '</p>'
        + '<div data-own="' + l.id + '">' + codeBox('', 'Your data', 'own' + l.id) + '</div><div data-facts="' + l.id + '"></div></section>' : '')
      + '<section class="card" aria-labelledby="h-mis"><h2 id="h-mis">Common mistakes</h2><ul class="learn">' + l.mistakes.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>'
      + '<h3>Now you can…</h3><p>' + esc(l.done) + '</p></section>'
      + '<nav class="lnav" aria-label="Lessons">' + (prev ? '<a class="btn" href="#/' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<a class="btn" href="#/">← All lessons</a>')
      + '<button type="button" class="btn ' + (done.has(l.id) ? 'done' : '') + '" id="markDone" aria-pressed="' + done.has(l.id) + '">' + (done.has(l.id) ? '✓ Done' : 'Mark as done') + '</button>'
      + (nxt ? '<a class="btn primary" href="#/' + nxt.id + '">' + esc(nxt.title) + ' →</a>' : '<a class="btn primary" href="#/">All lessons</a>') + '</nav>';

    if ($('minePanel')) { $('minePanel').querySelector('.ownread').innerHTML = '<h3>The line that reads your file</h3><div data-own="read">' + codeBox('', 'Reads your file', 'ownread') + '</div>'; }
    refreshOwn(); refreshFacts();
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
    if (c) copyCode(c);
    if (f) { const n = f.dataset.file; if (D.files[n]) download(n, D.files[n], 'text/csv'); else { const b = atob(O.files[n]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); download(n, u, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'); } }
    if (nb) { const l = byId(nb.dataset.nb); download(String(number(l)).padStart(2, '0') + '_' + l.title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') + '.ipynb', notebook(l), 'application/json'); }
    if (e.target.closest('#pickFile')) { $('fileIn').click(); return; }
    if (ch) checkQuiz(byId(location.hash.replace(/^#\/?/, '')), Number(ch.dataset.check));
  });
  document.addEventListener('input', e => {
    const el = e.target; if (!el.dataset || !el.dataset.m || el.tagName === 'SELECT') return;
    mine[el.dataset.m] = el.dataset.m === 'header' ? Math.max(1, Number(el.value) || 1) : el.value;
    if (el.dataset.m === 'head') { const had = document.querySelectorAll('[data-role]').length; guessRoles(); saveMine(); if (headCols().length && !had || !headCols().length && had) redrawPanel(el); else { redrawRoles(); refreshOwn(); } return; }
    saveMine(); refreshOwn();
  });
  document.addEventListener('change', e => {
    const el = e.target; if (!el.dataset) return;
    if (el.id === 'fileIn' && el.files && el.files[0]) { openFile(el.files[0]); return; }
    if (el.dataset.m === 'sheet' && el.tagName === 'SELECT' && file && file.excel) { mine.sheet = el.value; readSheet(true).then(() => { saveMine(); redrawPanel(el); refreshFacts(); }); return; }
    if (el.dataset.m === 'header' && file) { mine.header = Math.max(1, Number(el.value) || 1); settle(); saveMine(); redrawPanel(el); refreshFacts(); return; }
    if (el.dataset.role) { mine.roles[el.dataset.role] = el.value; saveMine(); refreshOwn(); refreshFacts(); return; }
    if (el.dataset.m && el.tagName === 'SELECT') { mine[el.dataset.m] = el.value; saveMine(); redrawPanel(el); }
  });
  function redrawPanel(focus) {
    const p = $('minePanel'); if (!p) return; const key = focus && (focus.dataset.m || focus.dataset.role);
    const pos = focus && focus.selectionStart; p.outerHTML = minePanel();
    $('minePanel').querySelector('.ownread').innerHTML = '<h3>The line that reads your file</h3><div data-own="read">' + codeBox('', 'Reads your file', 'ownread') + '</div>';
    refreshOwn(); refreshFacts(); const f = key && document.querySelector('[data-m="' + key + '"]'); if (f) { f.focus(); if (pos != null && f.setSelectionRange) try { f.setSelectionRange(pos, pos); } catch (x) { /* number boxes */ } }
  }
  function redrawRoles() { document.querySelectorAll('[data-role]').forEach(s => { const cols = headCols(); s.innerHTML = '<option value="">(none)</option>' + cols.map(c => '<option' + (c === mine.roles[s.dataset.role] ? ' selected' : '') + '>' + esc(c) + '</option>').join(''); }); }
  $('pdv').textContent = O.pandas;
  window.addEventListener('hashchange', route);
  route();
  window.LP_UI = { notebook, copies };
})();
