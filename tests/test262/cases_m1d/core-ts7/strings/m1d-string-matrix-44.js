/*---
description: String trim/slice/case/includes matrix case 44
esid: sec-ecmascript-language-expressions
---*/
const s = "  key44_val69  ";
const t = s.trim();
assert.sameValue(t, "key44_val69");
assert.sameValue(t.slice(4, 8), "4_va");
assert.sameValue(t.toUpperCase().toLowerCase(), "key44_val69");
assert.sameValue(t.includes("key44"), true);
