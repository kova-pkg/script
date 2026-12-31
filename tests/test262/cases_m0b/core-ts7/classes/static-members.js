/*---
description: Static fields and methods attach to the class constructor and not instances
esid: sec-class-definitions
features: [class-static-fields-public]
flags: []
---*/
class Counter {
  static total = 0;
  static next() { Counter.total++; return Counter.total; }
}
assert.sameValue(Counter.next(), 1);
assert.sameValue(Counter.next(), 2);
const inst = new Counter();
assert.sameValue(inst.total, undefined);
assert.sameValue(inst.next, undefined);
