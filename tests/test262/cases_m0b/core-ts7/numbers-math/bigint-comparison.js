/*---
description: BigInt compares numerically with Number under relational operators and == but not ===
esid: sec-bigint-objects
features: [BigInt]
flags: []
---*/
assert.sameValue(10n === 10, false);
assert.sameValue(10n == 10, true);
assert.sameValue(10n > 9, true);
assert.sameValue(10n < 11, true);
assert.sameValue(BigInt("9007199254740993"), 9007199254740993n);
