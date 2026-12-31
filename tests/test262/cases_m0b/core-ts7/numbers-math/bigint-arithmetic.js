/*---
description: BigInt supports arbitrary-precision integer arithmetic beyond MAX_SAFE_INTEGER
esid: sec-bigint-objects
features: [BigInt]
flags: []
---*/
const big = 9007199254740993n;
assert.sameValue(big + 1n, 9007199254740994n);
assert.sameValue(big * 2n, 18014398509481986n);
assert.sameValue((10n / 3n), 3n);
assert.sameValue((10n % 3n), 1n);
assert.sameValue(2n ** 60n, 1152921504606846976n);
