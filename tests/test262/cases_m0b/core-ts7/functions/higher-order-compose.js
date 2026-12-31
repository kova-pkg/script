/*---
description: Higher-order functions can compose unary transformations right-to-left
esid: sec-arrow-function-definitions
features: [arrow-function]
flags: []
---*/
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
const double = (n) => n * 2;
const inc = (n) => n + 1;
const square = (n) => n * n;
assert.sameValue(compose(square, inc, double)(3), 49);
