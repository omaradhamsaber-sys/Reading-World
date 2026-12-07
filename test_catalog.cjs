const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync(__dirname + "/app.js", "utf8");
const catalogStart = source.search(/\bconst\s+questions\s*=/);
const catalogEnd = source.search(/\blet\s+answers\s*=/);
assert.ok(
  catalogStart >= 0 && catalogEnd > catalogStart,
  "Catalog source not found",
);
const catalog = source.slice(catalogStart, catalogEnd);
const scoreMatch = source.match(/function\s+score\s*\(\s*b\s*\)\s*\{[^}]*\}/);
assert.ok(scoreMatch, "Scoring function not found");
const score = scoreMatch[0];

const ctx = vm.createContext({});
vm.runInContext(
  catalog +
    "\nlet answers=[];\n" +
    score +
    "\nthis.result={books,questions,rank:(a)=>{answers=a;return [...books].sort((x,y)=>score(y)-score(x)).slice(0,6).map(b=>b.id)},scoreFor:(b,a)=>{answers=a;return score(b)}};",
  ctx,
);
const { books, questions, rank, scoreFor } = ctx.result;
assert.equal(books.length, 48);
assert.equal(new Set(books.map((b) => b.id)).size, 48);
assert.equal(questions.length, 4);
let combinations = 0;
for (const interest of questions[0][2])
  for (const level of questions[1][2])
    for (const mood of questions[2][2]) {
      const a = [interest, level, mood, questions[3][2][0]],
        b = [...a.slice(0, 3), questions[3][2][1]];
      const ranked = rank(a);
      assert.equal(ranked.length, 6);
      assert.deepEqual(ranked, rank(b));
      const scores = ranked.map((id) =>
        scoreFor(
          books.find((b) => b.id === id),
          a,
        ),
      );
      assert.ok(scores.every((s, i) => i === 0 || scores[i - 1] >= s));
      combinations++;
    }
assert.equal(
  rank(["Self Development", "Beginner", "Motivated", "To improve myself"])[0],
  1,
);
console.log(
  `PASS: 48 stable IDs, 4 questions, ${combinations} combinations, ranked top six, motivation excluded.`,
);
