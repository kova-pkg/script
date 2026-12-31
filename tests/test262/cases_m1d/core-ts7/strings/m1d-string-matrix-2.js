/*---
description: String trim/slice/case/includes matrix case 2
esid: sec-ecmascript-language-expressions
---*/
const s = "  key2_val34  ";
const t = s.trim();
assert.sameValue(t, "key2_val34");
assert.sameValue(t.slice(2, 8), "y2_val");
assert.sameValue(t.toUpperCase().toLowerCase(), "key2_val34");
assert.sameValue(t.includes("key2"), true);
