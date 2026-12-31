/*---
description: String trim/slice/case/includes matrix case 33
esid: sec-ecmascript-language-expressions
---*/
const s = "  key33_val76  ";
const t = s.trim();
assert.sameValue(t, "key33_val76");
assert.sameValue(t.slice(3, 8), "33_va");
assert.sameValue(t.toUpperCase().toLowerCase(), "key33_val76");
assert.sameValue(t.includes("key33"), true);
