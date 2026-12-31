/*---
description: Class getters and setters intercept property reads and writes on instances
esid: sec-class-definitions
features: [class]
flags: []
---*/
class Temp {
  constructor(c) { this._c = c; }
  get f() { return this._c * 9 / 5 + 32; }
  set f(val) { this._c = (val - 32) * 5 / 9; }
}
const t = new Temp(0);
assert.sameValue(t.f, 32);
t.f = 212;
assert.sameValue(t._c, 100);
