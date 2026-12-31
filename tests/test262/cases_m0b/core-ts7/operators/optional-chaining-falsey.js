/*---
description: Optional chaining does not short-circuit on non-nullish falsey values
esid: sec-optional-chains
features: [optional-chaining]
flags: []
---*/
// kova-expected-gap: Boolean.prototype.valueOf is not dispatched in x.script.ts
assert.sameValue(""?.length, 0);
assert.sameValue((0)?.toString(), "0");
assert.sameValue(false?.valueOf(), false);
const obj = { value: 0 };
assert.sameValue(obj?.value ?? 99, 0);
