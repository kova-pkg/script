/*---
description: Accessing a private field on an object lacking the brand throws TypeError
esid: sec-class-definitions
features: [class-fields-private]
flags: []
---*/
class Holder {
  #secret = 1;
  static peek(o) { return o.#secret; }
}
assert.throws(TypeError, () => Holder.peek({}));
