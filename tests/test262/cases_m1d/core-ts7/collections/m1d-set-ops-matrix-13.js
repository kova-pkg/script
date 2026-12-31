/*---
description: ES2025 Set algebra matrix case 13
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([13,14,15]);
const B = new Set([14,15,16]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "13,14,15,16");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "14,15");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "13");
