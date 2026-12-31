/*---
description: if/else-if/else executes only the first matching branch
esid: sec-if-statement
features: [control-flow]
flags: []
---*/
function classify(n) {
  if (n < 0) return "neg";
  else if (n === 0) return "zero";
  else if (n < 10) return "small";
  else return "big";
}
assert.sameValue(classify(-5), "neg");
assert.sameValue(classify(0), "zero");
assert.sameValue(classify(7), "small");
assert.sameValue(classify(100), "big");
