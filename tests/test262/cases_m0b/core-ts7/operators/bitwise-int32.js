/*---
description: Bitwise operators truncate operands using ToInt32 and unsigned shift uses ToUint32
esid: sec-binary-bitwise-operators
features: [bitwise]
flags: []
---*/
assert.sameValue((0x100000001 | 0), 1);
assert.sameValue((-1 >>> 0), 4294967295);
assert.sameValue((-1 >> 4), -1);
assert.sameValue((5 & 3), 1);
assert.sameValue((5 ^ 3), 6);
assert.sameValue(~0, -1);
assert.sameValue(1 << 31, -2147483648);
