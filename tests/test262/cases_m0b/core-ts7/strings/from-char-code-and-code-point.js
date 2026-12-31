/*---
description: String.fromCharCode and String.fromCodePoint reconstruct ASCII and astral strings
esid: sec-string.fromcodepoint
features: [String]
flags: []
---*/
// kova-expected-gap: String.fromCodePoint range validation / conversion mismatch in x.script.ts
assert.sameValue(String.fromCharCode(65, 66, 67), "ABC");
assert.sameValue(String.fromCodePoint(0x1F600), "😀");
assert.throws(RangeError, () => String.fromCodePoint(-1));
