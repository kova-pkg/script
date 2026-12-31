/*---
description: Static methods are inherited by subclasses
esid: sec-class-definitions
features: [class]
flags: []
---*/
class Base { static kind() { return "base"; } }
class Child extends Base {}
assert.sameValue(Child.kind(), "base");
