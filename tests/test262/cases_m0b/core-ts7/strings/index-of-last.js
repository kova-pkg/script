/*---
description: String indexOf and lastIndexOf locate substrings with position offsets
esid: sec-string.prototype.indexof
features: [String]
flags: []
---*/
// kova-expected-gap: String.prototype.lastIndexOf is not dispatched in x.script.ts
const s = "bananas";
assert.sameValue(s.indexOf("an"), 1);
assert.sameValue(s.indexOf("an", 2), 3);
assert.sameValue(s.lastIndexOf("an"), 3);
assert.sameValue(s.lastIndexOf("an", 2), 1);
assert.sameValue(s.indexOf("zz"), -1);
