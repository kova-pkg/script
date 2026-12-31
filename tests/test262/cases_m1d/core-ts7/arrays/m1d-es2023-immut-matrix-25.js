/*---
description: ES2023 toSorted/toReversed/at matrix case 25
esid: sec-ecmascript-language-expressions
---*/
const a = [-13,0,13,-3,10,-6];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-13,-6,-3,0,10,13");
assert.sameValue(a.toReversed().join(","), "-6,10,-3,13,0,-13");
assert.sameValue(a.at(-1), -6);
assert.sameValue(a.join(","), "-13,0,13,-3,10,-6");
