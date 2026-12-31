/*---
description: Optional chaining short-circuits property, element, and call chains on nullish base
esid: sec-optional-chains
features: [optional-chaining]
flags: []
---*/
let side = 0;
const bump = () => { side++; return "k"; };
const n = null;
const u = undefined;
assert.sameValue(n?.a?.b, undefined);
assert.sameValue(u?.[bump()], undefined);
assert.sameValue(n?.(bump()), undefined);
assert.sameValue(side, 0);
const obj = { nested: { fn: (x) => x + 1 } };
assert.sameValue(obj?.nested?.fn?.(41), 42);
