/*---
description: ES2025 Set algebra matrix case 5
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([5,6,7]);
const B = new Set([6,7,8]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "5,6,7,8");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "6,7");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "5");
