/*---
description: Named function expression binds its name inside its body without leaking outside
esid: sec-function-definitions
features: [functions]
flags: []
---*/
const fn = function fib(n) {
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
};
assert.sameValue(fn(7), 13);
assert.sameValue(typeof fib, "undefined");
