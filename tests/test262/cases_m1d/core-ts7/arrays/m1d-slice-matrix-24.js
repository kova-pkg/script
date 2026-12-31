/*---
description: Array.prototype.slice matrix case 24 (0..4)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(0, 4).join(","), "a,b,c,d");
assert.sameValue(arr.length, 10);
