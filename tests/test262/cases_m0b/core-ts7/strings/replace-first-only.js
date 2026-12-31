/*---
description: String.prototype.replace with a string pattern replaces only the first occurrence
esid: sec-string.prototype.replace
features: [String]
flags: []
---*/
// kova-expected-gap: String.prototype.replace callback replacer mismatch in x.script.ts
assert.sameValue("a-b-a-b".replace("a", "X"), "X-b-a-b");
assert.sameValue("foo 1 bar".replace("1", (m) => "[" + m + "]"), "foo [1] bar");
