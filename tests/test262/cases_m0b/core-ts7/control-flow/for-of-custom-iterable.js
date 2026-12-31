/*---
description: for-of consumes custom objects implementing Symbol.iterator
esid: sec-for-in-and-for-of-statements
features: [for-of, Symbol.iterator]
flags: []
---*/
const range = {
  [Symbol.iterator]() {
    let i = 1;
    return {
      next() {
        return i <= 3 ? { value: i++, done: false } : { value: undefined, done: true };
      },
    };
  },
};
const out = [];
for (const n of range) out.push(n * n);
assert.compareArray(out, [1, 4, 9]);
