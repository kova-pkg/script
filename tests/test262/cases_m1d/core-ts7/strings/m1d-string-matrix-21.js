/*---
description: String trim/slice/case/includes matrix case 21
esid: sec-ecmascript-language-expressions
---*/
const s = "  key21_val66  ";
const t = s.trim();
assert.sameValue(t, "key21_val66");
assert.sameValue(t.slice(1, 6), "ey21_");
assert.sameValue(t.toUpperCase().toLowerCase(), "key21_val66");
assert.sameValue(t.includes("key21"), true);
