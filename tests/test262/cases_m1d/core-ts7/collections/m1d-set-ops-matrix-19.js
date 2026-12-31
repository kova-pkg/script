/*---
description: ES2025 Set algebra matrix case 19
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([19,20,21]);
const B = new Set([20,21,22]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "19,20,21,22");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "20,21");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "19");
