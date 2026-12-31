/*---
description: String trim/slice/case/includes matrix case 32
esid: sec-ecmascript-language-expressions
---*/
const s = "  key32_val59  ";
const t = s.trim();
assert.sameValue(t, "key32_val59");
assert.sameValue(t.slice(2, 6), "y32_");
assert.sameValue(t.toUpperCase().toLowerCase(), "key32_val59");
assert.sameValue(t.includes("key32"), true);
