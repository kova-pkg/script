/*---
description: Array.prototype.slice matrix case 23 (5..8)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(5, 8).join(","), "f,g,h");
assert.sameValue(arr.length, 10);
