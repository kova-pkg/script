/*---
description: Array.prototype.slice matrix case 25 (1..1)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(1, 1).join(","), "");
assert.sameValue(arr.length, 10);
