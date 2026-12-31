/*---
description: String.prototype.split handles string separators, empty separator, and limit
esid: sec-string.prototype.split
features: [String]
flags: []
---*/
// kova-expected-gap: String.prototype.split limit / empty separator mismatch in x.script.ts
assert.compareArray("a,b,c".split(","), ["a", "b", "c"]);
assert.compareArray("a,b,c".split(",", 2), ["a", "b"]);
assert.compareArray("abc".split(""), ["a", "b", "c"]);
assert.compareArray("abc".split("z"), ["abc"]);
