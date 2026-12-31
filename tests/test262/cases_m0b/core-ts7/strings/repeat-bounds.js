/*---
description: String.prototype.repeat handles 0 and positive counts and throws RangeError on negative
esid: sec-string.prototype.repeat
features: [String]
flags: []
---*/
assert.sameValue("ab".repeat(0), "");
assert.sameValue("ab".repeat(3), "ababab");
assert.sameValue("".repeat(100), "");
assert.throws(RangeError, () => "a".repeat(-1));
