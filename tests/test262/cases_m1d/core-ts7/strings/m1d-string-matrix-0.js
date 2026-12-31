/*---
description: String trim/slice/case/includes matrix case 0
esid: sec-ecmascript-language-expressions
---*/
const s = "  key0_val0  ";
const t = s.trim();
assert.sameValue(t, "key0_val0");
assert.sameValue(t.slice(0, 4), "key0");
assert.sameValue(t.toUpperCase().toLowerCase(), "key0_val0");
assert.sameValue(t.includes("key0"), true);
