/*---
description: Object and array destructuring apply defaults only for undefined and gather rest
esid: sec-destructuring-binding-patterns
features: [destructuring-binding]
flags: []
---*/
const { a = 1, b = 2, ...restObj } = { a: undefined, b: null, c: 3, d: 4 };
assert.sameValue(a, 1);
assert.sameValue(b, null);
assert.compareArray(Object.keys(restObj).sort(), ["c", "d"]);
assert.sameValue(restObj.c, 3);
const [first = 10, , third = 30, ...restArr] = [undefined, 20, undefined, 40, 50];
assert.sameValue(first, 10);
assert.sameValue(third, 30);
assert.compareArray(restArr, [40, 50]);
