/*---
description: String.prototype.split with limit 0 always returns an empty array
esid: sec-string.prototype.split
features: [String]
flags: []
---*/
// kova-expected-gap: String.prototype.split limit=0 does not return empty array in x.script.ts
assert.compareArray("a,b,c".split(",", 0), []);
