/*---
description: ES2025 Set algebra matrix case 17
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([17,18,19]);
const B = new Set([18,19,20]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "17,18,19,20");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "18,19");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "17");
