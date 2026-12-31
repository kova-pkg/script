/*---
description: RegExp y flag anchors matches strictly at lastIndex
esid: sec-regexp-pattern-flags
features: [RegExp]
flags: []
---*/
const re = /ab/y;
re.lastIndex = 2;
assert.sameValue(re.test("xxab"), true);
assert.sameValue(re.lastIndex, 4);
re.lastIndex = 1;
assert.sameValue(re.test("xxab"), false);
assert.sameValue(re.lastIndex, 0);
