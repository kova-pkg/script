/*---
description: Recursive sum and closure capture matrix case 39
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(39);
assert.sameValue(tri(120), 7260);
assert.sameValue(add(tri(120)), 7299);
