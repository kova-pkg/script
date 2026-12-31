/*---
description: Array.prototype.slice matrix case 37 (1..3)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(1, 3).join(","), "b,c");
assert.sameValue(arr.length, 10);
