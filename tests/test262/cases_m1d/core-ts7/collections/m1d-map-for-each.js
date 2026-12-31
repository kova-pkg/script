/*---
description: Map.forEach receives value and key
esid: sec-ecmascript-language-expressions
---*/
const out = []; const m = new Map([["x", 1], ["y", 2]]); m.forEach((v, k) => out.push(k + "=" + v)); assert.sameValue(out.join(","), "x=1,y=2");
