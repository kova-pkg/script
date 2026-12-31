/*---
description: Array.prototype.slice matrix case 20 (2..2)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(2, 2).join(","), "");
assert.sameValue(arr.length, 10);
