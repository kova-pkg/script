/*---
description: Array.prototype.slice matrix case 34 (4..8)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(4, 8).join(","), "e,f,g,h");
assert.sameValue(arr.length, 10);
