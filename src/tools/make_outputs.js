/* Writes src/parts/lp_outputs.js: what every step, quiz and exercise prints, from running the code with pandas 2
   (the reference, what most people have) and pandas 3. The page shows pandas 2's output and a note where pandas 3 differs.
   Usage: node src/tools/make_outputs.js <python with pandas 2> <python with pandas 3> */
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const L = require('../parts/lp_lessons.js'), D = require('../parts/lp_data.js');
const [py2, py3] = process.argv.slice(2);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lp-'));
Object.keys(D.files).forEach(f => fs.writeFileSync(path.join(dir, f), D.files[f]));
execFileSync(py2, [path.join(__dirname, 'make_xlsx.py'), dir]);   // the practice workbook, stored in lp_outputs.js for the page
fs.writeFileSync(path.join(dir, 'lessons.json'), JSON.stringify(L));
const run = py => JSON.parse(execFileSync(py, [path.join(__dirname, 'exec_lessons.py'), path.join(dir, 'lessons.json'), dir], { encoding: 'utf8', maxBuffer: 50e6 }));
const a = run(py2), b = run(py3), bad = [];
const out = { pandas: a.pandas, pandas3: b.pandas, lessons: {}, files: { 'orders.xlsx': fs.readFileSync(path.join(dir, 'orders.xlsx')).toString('base64') } };
L.forEach(l => {
  const A = a.lessons[l.id], B = b.lessons[l.id], o = { steps: [], quiz: [], exercise: null };
  const one = (x, y, where) => { if (!x.ok) bad.push(l.id + ' ' + where + ': ' + x.error); if (!y.ok) bad.push(l.id + ' ' + where + ' (pandas 3): ' + y.error); return x.out === y.out ? { out: x.out } : { out: x.out, out3: y.out }; };
  A.steps.forEach((x, i) => { const r = one(x, B.steps[i], 'step ' + (i + 1)); o.steps.push(l.steps[i].varies ? { out: l.steps[i].varies, varies: true } : r); });
  A.quiz.forEach((x, i) => { o.quiz.push(one(x, B.quiz[i], 'quiz ' + (i + 1))); if (x.out !== l.quiz[i].answer) bad.push(l.id + ' quiz ' + (i + 1) + ': the answer is ' + JSON.stringify(x.out) + ', not ' + JSON.stringify(l.quiz[i].answer)); if (B.quiz[i].out !== x.out) bad.push(l.id + ' quiz ' + (i + 1) + ': pandas 3 prints something else'); });
  o.exercise = one(A.exercise, B.exercise, 'exercise');
  out.lessons[l.id] = o;
});
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(__dirname, '../parts/lp_outputs.js'), '/* Written by src/tools/make_outputs.js from running the lessons. Do not edit by hand. */\n(function (root) { root.LP_OUT = ' + JSON.stringify(out, null, 1) + '; if (typeof module !== "undefined") module.exports = root.LP_OUT; })(typeof window !== "undefined" ? window : globalThis);\n');
console.log('pandas', a.pandas, 'and', b.pandas, ':', L.length, 'lessons written');
