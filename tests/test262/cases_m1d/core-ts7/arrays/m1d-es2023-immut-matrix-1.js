/*---
description: ES2023 toSorted/toReversed/at matrix case 1
esid: sec-ecmascript-language-expressions
---*/
const a = [-7,6,-10,3,-13,0];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-13,-10,-7,0,3,6");
assert.sameValue(a.toReversed().join(","), "0,-13,3,-10,6,-7");
assert.sameValue(a.at(-1), 0);
assert.sameValue(a.join(","), "-7,6,-10,3,-13,0");
