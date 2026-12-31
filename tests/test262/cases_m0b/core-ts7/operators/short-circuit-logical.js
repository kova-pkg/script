/*---
description: Logical && and || return the deciding operand value and short-circuit the RHS
esid: sec-binary-logical-operators
features: [operators]
flags: []
---*/
let calls = 0;
const boom = () => { calls++; return 99; };
assert.sameValue(0 && boom(), 0);
assert.sameValue(1 || boom(), 1);
assert.sameValue(calls, 0);
assert.sameValue("" || "fallback", "fallback");
assert.sameValue("ok" && 42, 42);
assert.sameValue(null && boom(), null);
