/*---
description: String trim/slice/case/includes matrix case 12
esid: sec-ecmascript-language-expressions
---*/
const s = "  key12_val10  ";
const t = s.trim();
assert.sameValue(t, "key12_val10");
assert.sameValue(t.slice(2, 6), "y12_");
assert.sameValue(t.toUpperCase().toLowerCase(), "key12_val10");
assert.sameValue(t.includes("key12"), true);
