/*---
description: String trim/slice/case/includes matrix case 13
esid: sec-ecmascript-language-expressions
---*/
const s = "  key13_val27  ";
const t = s.trim();
assert.sameValue(t, "key13_val27");
assert.sameValue(t.slice(3, 8), "13_va");
assert.sameValue(t.toUpperCase().toLowerCase(), "key13_val27");
assert.sameValue(t.includes("key13"), true);
