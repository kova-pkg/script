/*---
description: Conditional operator is right-associative and evaluates only the selected branch
esid: sec-conditional-operator
features: [operators]
flags: []
---*/
const hit = [];
const pick = (label, v) => { hit.push(label); return v; };
const res = true ? pick("t", 1) : pick("f", 2);
assert.sameValue(res, 1);
assert.compareArray(hit, ["t"]);
const chained = false ? 1 : true ? 2 : 3;
assert.sameValue(chained, 2);
