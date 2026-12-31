/*---
description: Array.prototype.slice matrix case 38 (2..5)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(2, 5).join(","), "c,d,e");
assert.sameValue(arr.length, 10);
