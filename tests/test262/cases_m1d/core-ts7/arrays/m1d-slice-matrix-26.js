/*---
description: Array.prototype.slice matrix case 26 (2..3)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(2, 3).join(","), "c");
assert.sameValue(arr.length, 10);
