/* The lessons: every lesson has what the page needs, the stored outputs match a fresh run of the code (with the pandas
   that's installed: 2.x is compared with the main output, 3.x with the pandas 3 one), every quiz answer is what its
   code prints, and the options are all different. Needs Node and Python with pandas. */
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const L = require('../parts/lp_lessons.js'), O = require('../parts/lp_outputs.js'), D = require('../parts/lp_data.js');
let fails = 0; const ok = (l, c, x) => { console.log((c ? 'ok   ' : 'FAIL ') + l + (c || x === undefined ? '' : '  ' + JSON.stringify(x).slice(0, 600))); if (!c) fails++; };
const ids = new Set();
L.forEach(l => {
  ok(l.id + ': a unique id, a level, a title', !ids.has(l.id) && L.LEVELS.some(v => v[0] === l.level) && l.title); ids.add(l.id);
  ok(l.id + ': learn, why, 3+ steps, 3 questions, an exercise, mistakes, done', l.learn.length && l.why && l.steps.length >= 3 && l.quiz.length === 3 && l.exercise.task && l.exercise.start && l.exercise.hint && l.exercise.solution && l.mistakes.length && l.done);
  ok(l.id + ': every step has a title, text and code', l.steps.every(s => s.title && s.text && s.code));
  ok(l.id + ': answers differ from the wrong options', l.quiz.every(q => q.wrong.length === 3 && new Set([q.answer].concat(q.wrong)).size === 4));
  ok(l.id + ': outputs stored for every step and question', O.lessons[l.id] && O.lessons[l.id].steps.length === l.steps.length && O.lessons[l.id].quiz.length === l.quiz.length);
  ok(l.id + ': no tab characters in the code', ![].concat(l.steps.map(x => x.code), l.quiz.map(x => x.code), [l.exercise.start, l.exercise.solution]).some(c => c.includes('\t')));
});
// a fresh run with whatever python is here
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lpt-'));
Object.keys(D.files).forEach(f => fs.writeFileSync(path.join(dir, f), D.files[f]));
Object.keys(O.files).forEach(f => fs.writeFileSync(path.join(dir, f), Buffer.from(O.files[f], 'base64')));   // the practice workbook, as the page offers it
// "Try it on your data": run each lesson's own-data code with the practice file standing in for the learner's
const own = L.filter(l => l.own).map(l => ({ id: 'own_' + l.id, steps: [{ title: 'own', text: 'own', code: l.own.code.replace('{READ}', 'import pandas as pd\n\ndf = pd.read_csv("orders.csv")').replace('{READ_RAW}', 'raw = pd.read_csv("orders.csv", keep_default_na=False)').replace('{READ_LINE}', 'df = pd.read_csv("orders.csv")').replace(/\{PATH\}/g, '"orders.csv"').replace(/\{ID\}/g, '"order_id"').replace(/\{CAT\}/g, '"region"').replace(/\{NUM\}/g, '"amount"').replace(/\{DATE\}/g, '"order_date"') }], quiz: [], exercise: { solution: 'pass' } }));
ok('every lesson has a part for the learner’s own data', L.every(l => l.own && /\{READ(_LINE|_RAW)?\}|\{PATH\}/.test(l.own.code)));
fs.writeFileSync(path.join(dir, 'own.json'), JSON.stringify(own));
fs.writeFileSync(path.join(dir, 'lessons.json'), JSON.stringify(L));
const pys = (process.env.LP_PYTHONS || 'python3').split(',');
pys.forEach(py => {
  let r; try { r = JSON.parse(execFileSync(py, [path.join(__dirname, '../tools/exec_lessons.py'), path.join(dir, 'lessons.json'), dir], { encoding: 'utf8', maxBuffer: 50e6 })); } catch (e) { ok(py + ' ran the lessons', false, String(e.stderr || e).slice(-400)); return; }
  const major = r.pandas.split('.')[0], key = major === '2' ? 'out' : 'out3';
  console.log('-- pandas ' + r.pandas + ' (compared with the ' + (key === 'out' ? 'main' : 'pandas 3') + ' outputs)');
  L.forEach(l => {
    const A = r.lessons[l.id], S = O.lessons[l.id], want = o => (key === 'out3' && o.out3 !== undefined ? o.out3 : o.out);
    A.steps.forEach((x, i) => ok(l.id + ' step ' + (i + 1) + ' runs and prints what the page shows', x.ok && (S.steps[i].varies || x.out === want(S.steps[i])), x.ok ? { got: x.out, page: want(S.steps[i]) } : x.error));
    A.quiz.forEach((x, i) => ok(l.id + ' question ' + (i + 1) + ': the answer is what it prints', x.ok && x.out === l.quiz[i].answer, x.out));
    ok(l.id + ' exercise solution', A.exercise.ok && A.exercise.out === want(S.exercise), A.exercise.out);
  });
  const ro = JSON.parse(execFileSync(py, [path.join(__dirname, '../tools/exec_lessons.py'), path.join(dir, 'own.json'), dir], { encoding: 'utf8', maxBuffer: 50e6 }));
  own.forEach(o => ok(o.id + ': the own-data code runs (on the practice file)', ro.lessons[o.id].steps[0].ok, ro.lessons[o.id].steps[0].error));
});
console.log(fails ? fails + ' FAILED' : 'all passed'); process.exit(fails ? 1 : 0);
