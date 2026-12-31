/*---
description: String trim/slice/case/includes matrix case 22
esid: sec-ecmascript-language-expressions
---*/
const s = "  key22_val83  ";
const t = s.trim();
assert.sameValue(t, "key22_val83");
assert.sameValue(t.slice(2, 8), "y22_va");
assert.sameValue(t.toUpperCase().toLowerCase(), "key22_val83");
assert.sameValue(t.includes("key22"), true);
