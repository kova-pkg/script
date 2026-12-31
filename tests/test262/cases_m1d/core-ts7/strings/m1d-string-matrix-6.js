/*---
description: String trim/slice/case/includes matrix case 6
esid: sec-ecmascript-language-expressions
---*/
const s = "  key6_val5  ";
const t = s.trim();
assert.sameValue(t, "key6_val5");
assert.sameValue(t.slice(1, 7), "ey6_va");
assert.sameValue(t.toUpperCase().toLowerCase(), "key6_val5");
assert.sameValue(t.includes("key6"), true);
