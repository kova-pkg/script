/*---
description: new ignores primitive return values and honors returned object values
esid: sec-ecmascript-function-objects-construct-argumentslist-newtarget
features: [functions]
flags: []
---*/
function RetPrim() { this.x = 1; return 42; }
function RetObj() { this.x = 1; return { custom: 99 }; }
const p = new RetPrim();
const o = new RetObj();
assert.sameValue(p.x, 1);
assert.sameValue(o.custom, 99);
assert.sameValue(o.x, undefined);
