/* Your file, read in the browser: no Python, nothing uploaded, nothing kept after the tab closes. Reads CSV / text files
   and Excel sheets (lp_xlsx.js), finds the header row, and works out what pandas would make of each column, so each
   lesson can show what to expect from the learner's own file. No DOM, so Node can test it. */
(function (root) {
  'use strict';
  const W = {};
  /* the words read_csv turns into missing by default (pandas' own list) */
  W.NA = new Set(['', '#N/A', '#N/A N/A', '#NA', '-1.#IND', '-1.#QNAN', '-NaN', '-nan', '1.#IND', '1.#QNAN', '<NA>', 'N/A', 'NA', 'NULL', 'NaN', 'None', 'n/a', 'nan', 'null']);
  W.decode = function (bytes) {
    try { return { text: new TextDecoder('utf-8', { fatal: true }).decode(bytes).replace(/^﻿/, ''), encoding: '' }; }
    catch (e) { return { text: new TextDecoder('windows-1252').decode(bytes), encoding: 'cp1252' }; }
  };
  W.guessSep = function (text) {
    const first = text.split(/\r?\n/).slice(0, 5).join('\n'), count = s => first.split(s).length;
    return [',', ';', '\t', '|'].sort((a, b) => count(b) - count(a))[0];
  };
  /* CSV rows: quotes, "" inside quotes, line breaks inside quotes */
  W.parseCsv = function (text, sep, limit) {
    const rows = []; let row = [], cur = '', q = false, i = 0;
    const n = text.length;
    for (; i < n; i++) {
      const ch = text[i];
      if (q) { if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; continue; }
      if (ch === '"' && cur === '') q = true;
      else if (ch === sep) { row.push(cur); cur = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; if (limit && rows.length >= limit) return rows; }
      else cur += ch;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows;
  };
  /* the header: the first row with as many filled cells as any of the first 20 rows (rows above it are titles) */
  W.headerRow = function (rows) {
    const filled = rows.slice(0, 20).map(r => r.filter(v => v != null && String(v).trim() !== '').length), most = Math.max(0, ...filled);
    return Math.max(0, filled.findIndex(f => f === most && f > 0));
  };
  /* a table from rows of text: names from the header row, then one array per column */
  W.table = function (rows, header) {
    const names = (rows[header] || []).map((v, i) => String(v == null ? '' : v).trim() || 'Unnamed: ' + i);
    const seen = {}; const uniq = names.map(n => { seen[n] = (seen[n] || 0) + 1; return seen[n] > 1 ? n + '.' + (seen[n] - 1) : n; });
    const body = rows.slice(header + 1).filter(r => r.some(v => v != null && String(v).trim() !== ''));
    return { names: uniq, cols: uniq.map((n, j) => body.map(r => (r[j] == null ? '' : String(r[j])))), rows: body.length };
  };
  const isNum = v => /^\s*[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?\s*$/.test(v);
  const isInt = v => /^\s*[-+]?\d+\s*$/.test(v);
  const isDate = v => /^\s*(\d{4}-\d{1,2}-\d{1,2}([ T]\d{1,2}:\d{2}(:\d{2})?)?|\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}|[A-Za-z]{3,9} \d{1,2},? \d{4})\s*$/.test(v);
  W.missing = (v, excel) => (excel ? String(v).trim() === '' || W.NA.has(v) : W.NA.has(v));
  /* what pandas makes of a column read with the defaults */
  W.dtype = function (col, excel) {
    const vals = col.filter(v => !W.missing(v, excel));
    if (!vals.length) return 'float64';
    if (vals.every(v => v === 'True' || v === 'False' || v === 'TRUE' || v === 'FALSE')) return vals.length === col.length ? 'bool' : 'object';
    if (vals.every(isNum)) return vals.every(isInt) && vals.length === col.length ? 'int64' : 'float64';
    if (excel && vals.every(v => /^\d{4}-\d{2}-\d{2}( \d{2}:\d{2}:\d{2})?$/.test(v))) return 'datetime64[ns]';
    return 'object';
  };
  W.profile = function (t, excel) {
    return t.names.map((name, j) => {
      const col = t.cols[j], present = col.filter(v => !W.missing(v, excel)), distinct = new Set(present.map(v => v));
      const numish = present.filter(v => isNum(String(v).replace(/[$,%\s]/g, '').replace(/^\((.*)\)$/, '-$1'))).length;
      return { name, dtype: W.dtype(col, excel), missing: col.length - present.length, distinct: distinct.size, numShare: present.length ? numish / present.length : 0,
        dateShare: present.length ? present.filter(isDate).length / present.length : 0, unique: distinct.size === col.length && present.length === col.length,
        spaces: present.filter(v => v !== v.trim()).length, naWords: col.filter(v => v !== '' && W.NA.has(v)).length };
    });
  };
  /* which column plays each part in the lessons: from the data first, then the name */
  W.roles = function (prof) {
    const used = new Set(), pick = (test, name) => { const c = prof.filter(p => !used.has(p.name) && test(p)).sort((a, b) => (name.test(b.name) - name.test(a.name)))[0]; if (c) used.add(c.name); return c ? c.name : ''; };
    const id = pick(p => p.unique, /id|no|number|code|key/i);
    const date = pick(p => p.dateShare >= 0.8, /date|time|day/i);
    const num = pick(p => p.numShare >= 0.8 && p.distinct > 2 && !/id$|_id|code|key/i.test(p.name), /amount|price|qty|quantity|total|value|cost|sales|revenue/i);
    const cat = pick(p => p.distinct >= 2 && p.distinct <= Math.max(50, 0) && p.numShare < 0.5, /status|region|type|category|tier|segment|group|state|country|department/i);
    return { id, cat, num, date };
  };
  const toNum = v => { const s = String(v).replace(/[$,%\s]/g, '').replace(/^\((.*)\)$/, '-$1'); return isNum(s) ? Number(s) : NaN; };
  W.counts = function (col, excel, top) {
    const m = new Map(); col.forEach(v => { if (!W.missing(v, excel)) m.set(v, (m.get(v) || 0) + 1); });
    return Array.from(m.entries()).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, top || 10);
  };
  W.groupSum = function (t, cat, num, excel, top) {
    const ci = t.names.indexOf(cat), ni = t.names.indexOf(num), g = new Map();
    if (ci < 0 || ni < 0) return [];
    t.cols[ci].forEach((k, r) => { const key = W.missing(k, excel) ? '(empty)' : k, x = toNum(t.cols[ni][r]), e = g.get(key) || { key, rows: 0, total: 0 }; e.rows++; if (!isNaN(x)) e.total += x; g.set(key, e); });
    return Array.from(g.values()).sort((a, b) => b.total - a.total).slice(0, top || 10);
  };
  W.notNumbers = (col, excel) => col.filter(v => !W.missing(v, excel) && isNaN(toNum(v)));
  W.notDates = (col, excel) => col.filter(v => !W.missing(v, excel) && !isDate(v) && !/^\d{5}$/.test(String(v).trim()));
  root.LP_OWN = W;
  if (typeof module !== 'undefined') module.exports = W;
})(typeof window !== 'undefined' ? window : globalThis);
