/*---
description: ES2025 Set algebra matrix case 8
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([8,9,10]);
const B = new Set([9,10,11]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "8,9,10,11");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "9,10");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "8");
