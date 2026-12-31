/*---
description: Array.prototype.slice matrix case 46 (4..5)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(4, 5).join(","), "e");
assert.sameValue(arr.length, 10);
