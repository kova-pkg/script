/*---
description: ES2025 Set algebra matrix case 18
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([18,19,20]);
const B = new Set([19,20,21]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "18,19,20,21");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "19,20");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "18");
