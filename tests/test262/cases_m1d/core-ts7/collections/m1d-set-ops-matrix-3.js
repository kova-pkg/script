/*---
description: ES2025 Set algebra matrix case 3
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([3,4,5]);
const B = new Set([4,5,6]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "3,4,5,6");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "4,5");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "3");
