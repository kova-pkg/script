/*---
description: Recursive sum and closure capture matrix case 24
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(24);
assert.sameValue(tri(75), 2850);
assert.sameValue(add(tri(75)), 2874);
