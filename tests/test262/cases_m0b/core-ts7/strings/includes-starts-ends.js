/*---
description: includes, startsWith, and endsWith respect optional position arguments
esid: sec-string.prototype.includes
features: [String]
flags: []
---*/
// kova-expected-gap: String includes/startsWith/endsWith position argument mismatch in x.script.ts
const s = "hello world";
assert.sameValue(s.includes("world"), true);
assert.sameValue(s.includes("hello", 1), false);
assert.sameValue(s.startsWith("world", 6), true);
assert.sameValue(s.endsWith("hello", 5), true);
