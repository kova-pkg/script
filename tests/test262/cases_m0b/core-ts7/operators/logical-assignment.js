/*---
description: Logical assignment operators short-circuit and skip assignment when unnecessary
esid: sec-assignment-operators
features: [logical-assignment-operators]
flags: []
---*/
let writes = 0;
const target = {
  _a: 0,
  _b: 5,
  _c: null,
  get a() { return this._a; },
  set a(v) { writes++; this._a = v; },
  get b() { return this._b; },
  set b(v) { writes++; this._b = v; },
  get c() { return this._c; },
  set c(v) { writes++; this._c = v; },
};
target.a &&= 10;
target.b ||= 20;
target.c ??= 30;
assert.sameValue(writes, 1);
assert.sameValue(target.a, 0);
assert.sameValue(target.b, 5);
assert.sameValue(target.c, 30);
