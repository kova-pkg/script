/*---
description: Array.prototype.slice matrix case 33 (3..6)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(3, 6).join(","), "d,e,f");
assert.sameValue(arr.length, 10);
