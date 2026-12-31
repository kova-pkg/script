/*---
description: Array.prototype.slice matrix case 21 (3..4)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(3, 4).join(","), "d");
assert.sameValue(arr.length, 10);
