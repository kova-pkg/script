/*---
description: Array.prototype.slice matrix case 40 (4..4)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(4, 4).join(","), "");
assert.sameValue(arr.length, 10);
