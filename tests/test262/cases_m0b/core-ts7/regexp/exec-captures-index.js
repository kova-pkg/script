/*---
description: RegExp.prototype.exec populates full match, capture groups, and index
esid: sec-regexp.prototype.exec
features: [RegExp]
flags: []
---*/
const m = /(\w+)=(\d+)/.exec("x y=123 z");
assert.sameValue(m[0], "y=123");
assert.sameValue(m[1], "y");
assert.sameValue(m[2], "123");
assert.sameValue(m.index, 2);
assert.sameValue(/xyz/.exec("abc"), null);
