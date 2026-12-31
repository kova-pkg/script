/*---
description: ES2025 Set algebra matrix case 0
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([0,1,2]);
const B = new Set([1,2,3]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "0,1,2,3");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "1,2");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "0");
