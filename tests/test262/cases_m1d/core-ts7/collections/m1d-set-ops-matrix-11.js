/*---
description: ES2025 Set algebra matrix case 11
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([11,12,13]);
const B = new Set([12,13,14]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "11,12,13,14");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "12,13");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "11");
