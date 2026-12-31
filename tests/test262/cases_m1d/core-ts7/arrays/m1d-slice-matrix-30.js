/*---
description: Array.prototype.slice matrix case 30 (0..0)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(0, 0).join(","), "");
assert.sameValue(arr.length, 10);
