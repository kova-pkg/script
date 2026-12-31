/*---
description: Array.prototype.slice matrix case 32 (2..4)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(2, 4).join(","), "c,d");
assert.sameValue(arr.length, 10);
