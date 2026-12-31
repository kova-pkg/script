/*---
description: Arrow captures lexical this from enclosing method
esid: sec-ecmascript-language-expressions
---*/
const obj = { factor: 3, scale(arr) { return arr.map(x => x * this.factor); } }; assert.sameValue(obj.scale([1, 2, 3]).join(","), "3,6,9");
