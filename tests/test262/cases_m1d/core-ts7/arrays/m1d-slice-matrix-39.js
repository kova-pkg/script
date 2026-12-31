/*---
description: Array.prototype.slice matrix case 39 (3..7)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(3, 7).join(","), "d,e,f,g");
assert.sameValue(arr.length, 10);
