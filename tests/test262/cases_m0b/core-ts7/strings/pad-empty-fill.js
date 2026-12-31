/*---
description: padStart and padEnd with an empty fillString leave the string unchanged
esid: sec-string.prototype.padstart
features: [String.prototype.padStart]
flags: []
---*/
assert.sameValue("abc".padStart(10, ""), "abc");
assert.sameValue("abc".padEnd(10, ""), "abc");
