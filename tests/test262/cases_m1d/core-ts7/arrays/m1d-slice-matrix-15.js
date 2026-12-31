/*---
description: Array.prototype.slice matrix case 15 (3..3)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(3, 3).join(","), "");
assert.sameValue(arr.length, 10);
