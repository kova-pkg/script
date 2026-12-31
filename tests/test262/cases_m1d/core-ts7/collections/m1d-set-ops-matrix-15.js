/*---
description: ES2025 Set algebra matrix case 15
esid: sec-ecmascript-language-expressions
---*/
const A = new Set([15,16,17]);
const B = new Set([16,17,18]);
assert.sameValue(Array.from(A.union(B)).sort((x,y)=>x-y).join(","), "15,16,17,18");
assert.sameValue(Array.from(A.intersection(B)).sort((x,y)=>x-y).join(","), "16,17");
assert.sameValue(Array.from(A.difference(B)).sort((x,y)=>x-y).join(","), "15");
