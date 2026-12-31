/*---
description: ES2025 Set algebra matrix case 16
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([16,17,18]);
const B = new Set([17,18,19]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "16,17,18,19");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "17,18");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "16");
