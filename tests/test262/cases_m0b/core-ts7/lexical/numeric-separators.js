/*---
description: Numeric separators are allowed in decimal, hex, binary, octal, and fractional literals
esid: sec-literals-numeric-literals
features: [numeric-separator-literal]
flags: []
---*/
assert.sameValue(1_000_000, 1000000);
assert.sameValue(0xff_00, 65280);
assert.sameValue(0b1010_0101, 165);
assert.sameValue(0o7_5_5, 493);
assert.sameValue(1_2.3_4, 12.34);
