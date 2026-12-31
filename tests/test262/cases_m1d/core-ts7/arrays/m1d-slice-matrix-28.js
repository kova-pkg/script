/*---
description: Array.prototype.slice matrix case 28 (4..7)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(4, 7).join(","), "e,f,g");
assert.sameValue(arr.length, 10);
