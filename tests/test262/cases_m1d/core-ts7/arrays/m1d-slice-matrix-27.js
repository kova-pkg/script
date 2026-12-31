/*---
description: Array.prototype.slice matrix case 27 (3..5)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(3, 5).join(","), "d,e");
assert.sameValue(arr.length, 10);
