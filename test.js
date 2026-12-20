const pairs = require("./app"),
  a = require("node:assert/strict");
for (let j = 0; j < 625; j++) {
  let x = [0, 1, 2, 3].map((i) => Math.floor(j / 5 ** i) % 5),
    r = pairs(x),
    arr = x.flatMap((k, i) => Array(k).fill(i)),
    all = 0,
    same = 0;
  for (let i = 0; i < arr.length; i++)
    for (let h = 0; h < i; h++) {
      all++;
      if (arr[i] === arr[h]) same++;
    }
  a.equal(r.all, all);
  a.equal(r.same, same);
  a(all ? Math.abs(r.p - (1 - same / all)) < 1e-10 : r.p === null);
}
console.log(pairs([10, 10, 10, 10]), pairs([34, 2, 2, 2]));
