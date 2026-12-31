/*---
description: Array.prototype.slice matrix case 31 (1..2)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(1, 2).join(","), "b");
assert.sameValue(arr.length, 10);
