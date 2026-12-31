/*---
description: String trim/slice/case/includes matrix case 29
esid: sec-ecmascript-language-expressions
---*/
const s = "  key29_val8  ";
const t = s.trim();
assert.sameValue(t, "key29_val8");
assert.sameValue(t.slice(4, 9), "9_val");
assert.sameValue(t.toUpperCase().toLowerCase(), "key29_val8");
assert.sameValue(t.includes("key29"), true);
