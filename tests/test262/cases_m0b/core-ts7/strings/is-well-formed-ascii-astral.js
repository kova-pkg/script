/*---
description: isWellFormed returns true for valid ASCII and complete surrogate pairs
esid: sec-string.prototype.iswellformed
features: [well-formed-unicode-strings]
flags: []
---*/
assert.sameValue("hello".isWellFormed(), true);
assert.sameValue("😀".isWellFormed(), true);
assert.sameValue("\uD800".isWellFormed(), false);
