// Run: node test.js
const assert = require('assert');
const { QUESTIONS, calculateScores, classify, itemValue } = require('./script.js');
let n = 0; const t = (name, f) => { f(); n++; console.log('ok -', name); };
t('30 questions', () => assert.strictEqual(QUESTIONS.length, 30));
t('5 per dimension', () => { const c = {}; QUESTIONS.forEach(q => c[q.dim] = (c[q.dim] || 0) + 1); assert.deepStrictEqual(Object.values(c), [5,5,5,5,5,5]); });
t('15 D and 15 S items', () => { assert.strictEqual(QUESTIONS.filter(q => q.scale === 'D').length, 15); assert.strictEqual(QUESTIONS.filter(q => q.scale === 'S').length, 15); });
t('reverse scoring', () => { assert.strictEqual(itemValue(1, true), 4); assert.strictEqual(itemValue(4, true), 1); assert.strictEqual(itemValue(3, false), 3); });
t('score range 0-100 for all-uniform answers', () => { for (let a = 1; a <= 4; a++) { const s = calculateScores(Array(30).fill(a)); [s.dominance, s.submissiveness].forEach(v => assert(v >= 0 && v <= 100)); } });
t('extremes', () => {
  const ans = QUESTIONS.map(q => q.scale === 'D' ? (q.rev ? 1 : 4) : (q.rev ? 4 : 1));
  assert.deepStrictEqual(calculateScores(ans), { dominance: 100, submissiveness: 0 });
});
t('boundary diff 15', () => { assert.strictEqual(classify(65, 50), 'DOMINANT'); assert.strictEqual(classify(64, 50), 'ADAPTIVE'); assert.strictEqual(classify(50, 65), 'SUBMISSIVE'); assert.strictEqual(classify(50, 64), 'ADAPTIVE'); });
t('boundary score 60', () => { assert.strictEqual(classify(60, 60), 'BALANCED'); assert.strictEqual(classify(59, 60), 'ADAPTIVE'); assert.strictEqual(classify(60, 59), 'ADAPTIVE'); assert.strictEqual(classify(70, 60), 'BALANCED'); });
t('exhaustive and valid over all integer pairs', () => { const ok = ['DOMINANT','SUBMISSIVE','BALANCED','ADAPTIVE']; for (let d = 0; d <= 100; d++) for (let s = 0; s <= 100; s++) assert(ok.includes(classify(d, s))); });
console.log(n + ' tests passed');
