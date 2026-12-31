/*---
description: String trim/slice/case/includes matrix case 11
esid: sec-ecmascript-language-expressions
---*/
const s = "  key11_val90  ";
const t = s.trim();
assert.sameValue(t, "key11_val90");
assert.sameValue(t.slice(1, 8), "ey11_va");
assert.sameValue(t.toUpperCase().toLowerCase(), "key11_val90");
assert.sameValue(t.includes("key11"), true);
