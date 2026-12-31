/*---
description: Array.prototype.slice matrix case 47 (5..7)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(5, 7).join(","), "f,g");
assert.sameValue(arr.length, 10);
