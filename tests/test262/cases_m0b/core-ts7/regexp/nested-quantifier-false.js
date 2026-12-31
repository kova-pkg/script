/*---
description: Nested quantifier pattern returns false cleanly on non-matching input
esid: sec-quantifier
features: [RegExp]
flags: []
---*/
assert.sameValue(/^(a+)+$/.test("aaaaaaaaaa!"), false);
assert.sameValue(/^(a+)+$/.test("aaaaaaaaaa"), true);
