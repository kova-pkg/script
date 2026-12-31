/*---
description: Class expressions can be assigned to bindings and instantiated dynamically
esid: sec-class-definitions
features: [class]
flags: []
---*/
function makeTagClass(prefix) {
  return class {
    tag(v) { return prefix + ":" + v; }
  };
}
const A = makeTagClass("A");
const B = makeTagClass("B");
assert.sameValue(new A().tag(1), "A:1");
assert.sameValue(new B().tag(2), "B:2");
