/*---
description: ES2025 Set algebra matrix case 6
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([6,7,8]);
const B = new Set([7,8,9]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "6,7,8,9");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "7,8");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "6");
