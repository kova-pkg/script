/*---
description: Hexadecimal, binary, and octal integer literals produce exact IEEE-754 numbers
esid: sec-literals-numeric-literals
features: [numeric-literals]
flags: []
---*/
assert.sameValue(0x1a, 26);
assert.sameValue(0XFF, 255);
assert.sameValue(0b1101, 13);
assert.sameValue(0B10000, 16);
assert.sameValue(0o77, 63);
assert.sameValue(0O10, 8);
