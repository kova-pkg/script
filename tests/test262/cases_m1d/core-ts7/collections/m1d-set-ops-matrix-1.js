/*---
description: ES2025 Set algebra matrix case 1
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([1,2,3]);
const B = new Set([2,3,4]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "1,2,3,4");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "2,3");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "1");
