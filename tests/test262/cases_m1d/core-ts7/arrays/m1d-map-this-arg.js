/*---
description: Array.map passes thisArg
esid: sec-ecmascript-language-expressions
---*/
const ctx = { mul: 3 }; assert.sameValue([1,2,3].map(function(v) { return v * this.mul; }, ctx).join(","), "3,6,9");
