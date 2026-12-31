/*---
description: Array.prototype.slice matrix case 42 (0..2)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(0, 2).join(","), "a,b");
assert.sameValue(arr.length, 10);
