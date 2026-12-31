/*---
description: JSON parse/stringify round-trip preserves structure
esid: sec-ecmascript-language-expressions
---*/
const src = { nums: [1, 2.5, -3], flag: false, empty: [], nested: { s: "ok" } }; const rt = JSON.parse(JSON.stringify(src)); assert.sameValue(rt.nums[1], 2.5); assert.sameValue(rt.nested.s, "ok");
