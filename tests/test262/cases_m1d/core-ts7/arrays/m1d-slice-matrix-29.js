/*---
description: Array.prototype.slice matrix case 29 (5..9)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(5, 9).join(","), "f,g,h,i");
assert.sameValue(arr.length, 10);
