/*---
description: Array.prototype.slice matrix case 13 (1..4)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(1, 4).join(","), "b,c,d");
assert.sameValue(arr.length, 10);
