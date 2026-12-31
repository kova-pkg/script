/*---
description: Function parameters support nested object/array destructuring with defaults
esid: sec-destructuring-binding-patterns
features: [destructuring-binding, default-parameters]
flags: []
---*/
function fmt({ name = "anon", scores: [first = 0, second = 0] = [] } = {}) {
  return name + ":" + (first + second);
}
assert.sameValue(fmt(), "anon:0");
assert.sameValue(fmt({ name: "ada", scores: [40, 2] }), "ada:42");
assert.sameValue(fmt({ name: "bob", scores: [7] }), "bob:7");
