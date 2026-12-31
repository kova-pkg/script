/*---
description: BigInt supports bitwise AND, OR, XOR, and shifts
esid: sec-bigint-objects
features: [BigInt]
flags: []
---*/
assert.sameValue(0b1100n & 0b1010n, 0b1000n);
assert.sameValue(0b1100n | 0b1010n, 0b1110n);
assert.sameValue(0b1100n ^ 0b1010n, 0b0110n);
assert.sameValue(1n << 40n, 1099511627776n);
assert.sameValue(16n >> 2n, 4n);
