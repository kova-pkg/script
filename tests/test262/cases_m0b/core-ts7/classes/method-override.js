/*---
description: Polymorphic dispatch calls subclass override when invoked via base method
esid: sec-class-definitions
features: [class]
flags: []
---*/
class Base {
  label() { return "base"; }
  describe() { return "kind=" + this.label(); }
}
class Derived extends Base {
  label() { return "derived"; }
}
assert.sameValue(new Derived().describe(), "kind=derived");
