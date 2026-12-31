/*---
description: Character classes and negated classes match expected ASCII sets
esid: sec-characterclass
features: [RegExp]
flags: []
---*/
assert.sameValue(/^[a-f0-9]+$/i.test("DeadBeef09"), true);
assert.sameValue(/^[^0-9]+$/.test("abc_"), true);
assert.sameValue(/^[^0-9]+$/.test("ab3"), false);
