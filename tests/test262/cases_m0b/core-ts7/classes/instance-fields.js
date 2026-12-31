/*---
description: Class public instance fields are initialized per instance before constructor body
esid: sec-class-definitions
features: [class-fields-public]
flags: []
---*/
class Box {
  items = [1, 2];
  count = this.items.length;
  constructor(extra) { this.items.push(extra); }
}
const b1 = new Box(3);
const b2 = new Box(4);
assert.compareArray(b1.items, [1, 2, 3]);
assert.compareArray(b2.items, [1, 2, 4]);
assert.sameValue(b1.count, 2);
