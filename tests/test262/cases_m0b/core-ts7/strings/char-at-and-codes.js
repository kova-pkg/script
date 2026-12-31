/*---
description: charAt, charCodeAt, and codePointAt distinguish UTF-16 units from astral code points
esid: sec-string.prototype.codepointat
features: [String]
flags: []
---*/
const s = "A😀";
assert.sameValue(s.charAt(0), "A");
assert.sameValue(s.charAt(9), "");
assert.sameValue(s.charCodeAt(0), 65);
assert.sameValue(s.codePointAt(1), 0x1F600);
assert.sameValue(s.codePointAt(99), undefined);
