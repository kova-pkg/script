/*---
description: Nullish coalescing only treats null and undefined as missing
esid: sec-binary-logical-operators
features: [coalesce-expression]
flags: []
---*/
let calls = 0;
const rhs = () => { calls++; return "rhs"; };
assert.sameValue(0 ?? rhs(), 0);
assert.sameValue("" ?? rhs(), "");
assert.sameValue(false ?? rhs(), false);
assert.sameValue(NaN ?? rhs(), NaN);
assert.sameValue(calls, 0);
assert.sameValue(null ?? "a", "a");
assert.sameValue(undefined ?? "b", "b");
