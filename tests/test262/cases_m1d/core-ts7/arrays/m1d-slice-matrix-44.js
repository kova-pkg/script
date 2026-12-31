/*---
description: Array.prototype.slice matrix case 44 (2..6)
esid: sec-ecmascript-language-expressions
---*/
const arr = ["a","b","c","d","e","f","g","h","i","j"];
assert.sameValue(arr.slice(2, 6).join(","), "c,d,e,f");
assert.sameValue(arr.length, 10);
