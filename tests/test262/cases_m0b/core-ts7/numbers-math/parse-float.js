/*---
description: parseFloat parses decimal, scientific notation, Infinity, and ignores trailing text
esid: sec-parsefloat-string
features: [Number]
flags: []
---*/
// kova-expected-gap: parseFloat edge-case mismatch (whitespace/trailing text/Infinity) in x.script.ts
assert.sameValue(parseFloat(" 3.14abc"), 3.14);
assert.sameValue(parseFloat("1.5e2"), 150);
assert.sameValue(parseFloat("-Infinity"), -Infinity);
assert.sameValue(parseFloat("nope"), NaN);
