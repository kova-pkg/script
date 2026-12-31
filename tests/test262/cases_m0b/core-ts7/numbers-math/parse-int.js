/*---
description: parseInt handles whitespace, signs, hex prefix, radix, and trailing junk
esid: sec-parseint-string-radix
features: [Number]
flags: []
---*/
// kova-expected-gap: parseInt edge-case mismatch (whitespace/hex/radix/trailing junk) in x.script.ts
assert.sameValue(parseInt("  42px", 10), 42);
assert.sameValue(parseInt("-0x10"), -16);
assert.sameValue(parseInt("ff", 16), 255);
assert.sameValue(parseInt("101", 2), 5);
assert.sameValue(parseInt("abc", 10), NaN);
