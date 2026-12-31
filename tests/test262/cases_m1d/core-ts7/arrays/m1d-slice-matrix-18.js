/*---
description: Array.prototype.slice matrix case 18 (0..3)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(0, 3).join(","), "a,b,c");
assert.sameValue(arr.length, 10);
