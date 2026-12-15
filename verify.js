// Sanity-checks data/competencies.js and data/roles.js after you edit them.
// Run: node verify.js
// Runs the plain <script>-style data files in a shared vm context, the
// same way a browser shares globals across separate <script src> tags.

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const sandbox = { console };
vm.createContext(sandbox);

function runScript(file){
  const code = fs.readFileSync(path.join(__dirname, file), 'utf8');
  vm.runInContext(code, sandbox, { filename: file });
}

runScript('data/competencies.js');
vm.runInContext('globalThis.COMPETENCIES = COMPETENCIES; globalThis.QUESTIONS = QUESTIONS;', sandbox);
runScript('data/roles.js');
vm.runInContext('globalThis.ROLES = ROLES; globalThis.OVERRIDES = OVERRIDES; globalThis.COMPANY_TEXT = COMPANY_TEXT; globalThis.weightFor = weightFor;', sandbox);

const { COMPETENCIES, QUESTIONS, ROLES, OVERRIDES, COMPANY_TEXT, weightFor } = sandbox;

let issues = [];

// 1. Every competency has exactly 3 questions, each well-formed.
COMPETENCIES.forEach(([id, name]) => {
  const qs = QUESTIONS[id];
  if (!qs) { issues.push(`Missing QUESTIONS entry for competency "${id}"`); return; }
  if (qs.length !== 3) issues.push(`"${id}" (${name}) has ${qs.length} questions, expected 3`);
  qs.forEach((q, i) => {
    if (!q.q) issues.push(`"${id}" question ${i} is missing text`);
    if (q.t === 'lk') return;
    if (!q.o || q.o.length < 2) issues.push(`"${id}" question ${i} needs at least 2 options`);
    else q.o.forEach(([text, score]) => {
      if (score < 1 || score > 5) issues.push(`"${id}" question ${i} has an out-of-range score: ${score}`);
    });
  });
});

// 2. Every competency id used in OVERRIDES actually exists.
const compIds = new Set(COMPETENCIES.map(c => c[0]));
Object.entries(OVERRIDES).forEach(([role, ov]) => {
  Object.keys(ov).forEach(cid => {
    if (!compIds.has(cid)) issues.push(`Role "${role}" references unknown competency id "${cid}"`);
  });
});

// 3. Every role tag has matching COMPANY_TEXT.
ROLES.forEach(([id, name, tags]) => {
  (tags || []).forEach(t => { if (!COMPANY_TEXT[t]) issues.push(`Role "${id}" uses tag "${t}" with no COMPANY_TEXT entry`); });
});

// 4. Role ids are unique; competency ids are unique.
const roleIds = ROLES.map(r => r[0]);
roleIds.forEach((id, i) => { if (roleIds.indexOf(id) !== i) issues.push(`Duplicate role id "${id}"`); });
const dupComp = [...compIds].length !== COMPETENCIES.length;
if (dupComp) issues.push('Duplicate competency id detected');

// 5. Score sanity: run a mock "all mid-range" pass to make sure scoring doesn't crash
// and every role produces a 0-100 score.
const mockAnswers = {};
COMPETENCIES.forEach(([id]) => { mockAnswers[id] = QUESTIONS[id].map(() => 3); });
const compScores = {};
COMPETENCIES.forEach(([id]) => {
  const a = mockAnswers[id];
  compScores[id] = Math.round((a.reduce((s, v) => s + v, 0) / a.length / 5) * 100);
});
ROLES.forEach(([id]) => {
  let num = 0, den = 0;
  COMPETENCIES.forEach(([cid]) => { const w = weightFor(id, cid); num += compScores[cid] * w; den += w; });
  const score = Math.round(num / den);
  if (isNaN(score) || score < 0 || score > 100) issues.push(`Role "${id}" produced an invalid score: ${score}`);
});

console.log(`Competencies: ${COMPETENCIES.length}`);
console.log(`Questions: ${COMPETENCIES.reduce((s, [id]) => s + QUESTIONS[id].length, 0)}`);
console.log(`Roles: ${ROLES.length}`);
console.log('');

if (issues.length === 0) {
  console.log('✔ No issues found.');
} else {
  console.log(`✘ ${issues.length} issue(s):`);
  issues.forEach(i => console.log('  - ' + i));
  process.exitCode = 1;
}
