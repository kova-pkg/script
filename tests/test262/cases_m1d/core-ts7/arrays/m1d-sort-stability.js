/*---
description: Array.sort preserves relative order of equal keys
esid: sec-ecmascript-language-expressions
---*/
const arr = [{k:1,v:"a"},{k:2,v:"b"},{k:1,v:"c"},{k:2,v:"d"}]; arr.sort((x,y) => x.k - y.k); assert.sameValue(arr.map(x => x.v).join(","), "a,c,b,d");
