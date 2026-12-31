/*---
description: ES2025 Set algebra matrix case 12
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([12,13,14]);
const B = new Set([13,14,15]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "12,13,14,15");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "13,14");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "12");
