/*---
description: toWellFormed replaces lone surrogates with U+FFFD while preserving valid text
esid: sec-string.prototype.towellformed
features: [well-formed-unicode-strings]
flags: []
---*/
assert.sameValue("a\uD800b".toWellFormed(), "a\uFFFDb");
assert.sameValue("a\uDC00b".toWellFormed(), "a\uFFFDb");
assert.sameValue("😀".toWellFormed(), "😀");
