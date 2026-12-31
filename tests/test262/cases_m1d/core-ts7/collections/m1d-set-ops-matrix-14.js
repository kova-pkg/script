/*---
description: ES2025 Set algebra matrix case 14
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([14,15,16]);
const B = new Set([15,16,17]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "14,15,16,17");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "15,16");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "14");
