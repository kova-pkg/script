/*---
description: Classes support Symbol-keyed computed methods including Symbol.iterator
esid: sec-class-definitions
features: [class, Symbol.iterator]
flags: []
---*/
const tag = Symbol("tag");
class Pair {
  constructor(a, b) { this.a = a; this.b = b; }
  [tag]() { return this.a + ":" + this.b; }
  *[Symbol.iterator]() { yield this.a; yield this.b; }
}
const p = new Pair(3, 4);
assert.sameValue(p[tag](), "3:4");
assert.compareArray([...p], [3, 4]);
