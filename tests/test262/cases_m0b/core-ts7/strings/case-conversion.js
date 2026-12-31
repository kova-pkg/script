/*---
description: toLowerCase and toUpperCase convert ASCII casing without mutating original
esid: sec-string.prototype.tolowercase
features: [String]
flags: []
---*/
assert.sameValue("HeLLo 123!".toLowerCase(), "hello 123!");
assert.sameValue("HeLLo 123!".toUpperCase(), "HELLO 123!");
