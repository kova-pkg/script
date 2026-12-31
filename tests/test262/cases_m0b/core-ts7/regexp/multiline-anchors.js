/*---
description: RegExp m flag matches ^ and $ at internal line boundaries
esid: sec-regexp-pattern-flags
features: [RegExp]
flags: []
---*/
const re = /^bar$/m;
assert.sameValue(re.test("foo\nbar\nbaz"), true);
assert.sameValue(/^bar$/.test("foo\nbar\nbaz"), false);
