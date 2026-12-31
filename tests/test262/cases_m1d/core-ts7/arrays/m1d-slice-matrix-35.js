/*---
description: Array.prototype.slice matrix case 35 (5..5)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(5, 5).join(","), "");
assert.sameValue(arr.length, 10);
