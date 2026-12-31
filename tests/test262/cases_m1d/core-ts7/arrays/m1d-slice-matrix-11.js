/*---
description: Array.prototype.slice matrix case 11 (5..6)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(5, 6).join(","), "f");
assert.sameValue(arr.length, 10);
