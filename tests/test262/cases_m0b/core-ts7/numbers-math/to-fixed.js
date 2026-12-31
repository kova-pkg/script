/*---
description: Number.prototype.toFixed formats fixed decimal places
esid: sec-number.prototype.tofixed
features: [Number]
flags: []
---*/
// kova-expected-gap: Number.prototype.toFixed is not dispatched on number receivers in x.script.ts
assert.sameValue((3.14159).toFixed(2), "3.14");
assert.sameValue((5).toFixed(3), "5.000");
assert.sameValue((2.6).toFixed(0), "3");
