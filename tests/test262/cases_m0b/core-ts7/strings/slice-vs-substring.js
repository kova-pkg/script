/*---
description: slice accepts negative offsets whereas substring clamps negatives to 0 and swaps args
esid: sec-string.prototype.slice
features: [String]
flags: []
---*/
const s = "abcdef";
assert.sameValue(s.slice(-3), "def");
assert.sameValue(s.slice(3, 1), "");
assert.sameValue(s.substring(-3, 2), "ab");
assert.sameValue(s.substring(4, 1), "bcd");
