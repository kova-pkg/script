/*---
description: void evaluates its operand for side effects and always yields undefined
esid: sec-void-operator
features: [operators]
flags: []
---*/
let ran = false;
const result = void (ran = true, 123);
assert.sameValue(ran, true);
assert.sameValue(result, undefined);
