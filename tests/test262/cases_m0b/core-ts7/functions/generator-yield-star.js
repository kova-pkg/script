/*---
description: yield* delegates iteration cleanly to nested iterables and generators
esid: sec-yieldexpression
features: [generators]
flags: []
---*/
function* inner() { yield 2; yield 3; }
function* outer() { yield 1; yield* inner(); yield* [4, 5]; }
assert.compareArray(Array.from(outer()), [1, 2, 3, 4, 5]);
