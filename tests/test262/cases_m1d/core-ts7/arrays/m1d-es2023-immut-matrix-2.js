/*---
description: ES2023 toSorted/toReversed/at matrix case 2
esid: sec-ecmascript-language-expressions
---*/
const a = [0,13,-3,10,-6,7];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-6,-3,0,7,10,13");
assert.sameValue(a.toReversed().join(","), "7,-6,10,-3,13,0");
assert.sameValue(a.at(-1), 7);
assert.sameValue(a.join(","), "0,13,-3,10,-6,7");
