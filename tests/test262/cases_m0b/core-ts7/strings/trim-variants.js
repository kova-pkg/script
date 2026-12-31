/*---
description: trim, trimStart, and trimEnd strip leading and/or trailing whitespace only
esid: sec-string.prototype.trim
features: [String.prototype.trimStart, String.prototype.trimEnd]
flags: []
---*/
const s = " \t hello \n ";
assert.sameValue(s.trim(), "hello");
assert.sameValue(s.trimStart(), "hello \n ");
assert.sameValue(s.trimEnd(), " \t hello");
