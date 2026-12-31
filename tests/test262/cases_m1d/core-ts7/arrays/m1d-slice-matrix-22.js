/*---
description: Array.prototype.slice matrix case 22 (4..6)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(4, 6).join(","), "e,f");
assert.sameValue(arr.length, 10);
