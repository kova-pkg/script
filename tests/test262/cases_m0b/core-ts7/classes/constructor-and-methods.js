/*---
description: Class constructors initialize instance state and share prototype methods
esid: sec-class-definitions
features: [class]
flags: []
---*/
class Point {
  constructor(x, y) { this.x = x; this.y = y; }
  distSq() { return this.x * this.x + this.y * this.y; }
}
const a = new Point(3, 4);
const b = new Point(0, 5);
assert.sameValue(a.distSq(), 25);
assert.sameValue(a.distSq === b.distSq, true);
