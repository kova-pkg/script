/*---
description: Arrow functions inherit this lexically from their enclosing scope
esid: sec-arrow-function-definitions
features: [arrow-function]
flags: []
---*/
const obj = {
  base: 10,
  makeAdder() {
    return (x) => this.base + x;
  },
};
const adder = obj.makeAdder();
assert.sameValue(adder(5), 15);
assert.sameValue(adder.call({ base: 999 }, 5), 15);
