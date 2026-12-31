/*---
description: Array.prototype.slice matrix case 36 (0..1)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(0, 1).join(","), "a");
assert.sameValue(arr.length, 10);
