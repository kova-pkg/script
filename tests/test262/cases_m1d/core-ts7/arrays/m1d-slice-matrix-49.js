/*---
description: Array.prototype.slice matrix case 49 (1..5)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(1, 5).join(","), "b,c,d,e");
assert.sameValue(arr.length, 10);
