/*---
description: Private fields are encapsulated per class and inaccessible outside the class body
esid: sec-class-definitions
features: [class-fields-private]
flags: []
---*/
class Secret {
  #val;
  constructor(v) { this.#val = v; }
  read() { return this.#val; }
  add(n) { this.#val += n; }
}
const s = new Secret(10);
s.add(5);
assert.sameValue(s.read(), 15);
assert.sameValue(s.val, undefined);
