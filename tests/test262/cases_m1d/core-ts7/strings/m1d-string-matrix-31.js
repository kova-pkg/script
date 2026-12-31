/*---
description: String trim/slice/case/includes matrix case 31
esid: sec-ecmascript-language-expressions
---*/
const s = "  key31_val42  ";
const t = s.trim();
assert.sameValue(t, "key31_val42");
assert.sameValue(t.slice(1, 8), "ey31_va");
assert.sameValue(t.toUpperCase().toLowerCase(), "key31_val42");
assert.sameValue(t.includes("key31"), true);
