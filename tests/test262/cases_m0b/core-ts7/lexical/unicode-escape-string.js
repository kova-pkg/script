/*---
description: String literals support hex, BMP, and astral Unicode code point escape sequences
esid: sec-literals-string-literals
features: [String]
flags: []
---*/
assert.sameValue("\x7a", "z");
assert.sameValue("\u03B1", "α");
assert.sameValue("\u{1F600}".length, 2);
assert.sameValue("\u{1F600}".codePointAt(0), 0x1F600);
