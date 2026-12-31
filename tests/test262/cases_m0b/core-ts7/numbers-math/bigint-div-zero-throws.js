/*---
description: BigInt division and remainder by 0n throw RangeError
esid: sec-bigint-objects
features: [BigInt]
flags: []
---*/
assert.throws(RangeError, () => 1n / 0n);
assert.throws(RangeError, () => 1n % 0n);
