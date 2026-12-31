/*---
description: ES2025 Set algebra matrix case 10
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([10,11,12]);
const B = new Set([11,12,13]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "10,11,12,13");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "11,12");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "10");
