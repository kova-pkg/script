/*---
description: String trim/slice/case/includes matrix case 16
esid: sec-ecmascript-language-expressions
---*/
const s = "  key16_val78  ";
const t = s.trim();
assert.sameValue(t, "key16_val78");
assert.sameValue(t.slice(1, 5), "ey16");
assert.sameValue(t.toUpperCase().toLowerCase(), "key16_val78");
assert.sameValue(t.includes("key16"), true);
