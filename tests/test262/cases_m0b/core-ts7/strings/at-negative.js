/*---
description: String.prototype.at supports negative offsets and returns undefined out of range
esid: sec-string.prototype.at
features: [String.prototype.at]
flags: []
---*/
assert.sameValue("abcdef".at(0), "a");
assert.sameValue("abcdef".at(-1), "f");
assert.sameValue("abcdef".at(-6), "a");
assert.sameValue("abcdef".at(-7), undefined);
assert.sameValue("abcdef".at(6), undefined);
