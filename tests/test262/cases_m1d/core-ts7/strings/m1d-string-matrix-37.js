/*---
description: String trim/slice/case/includes matrix case 37
esid: sec-ecmascript-language-expressions
---*/
const s = "  key37_val47  ";
const t = s.trim();
assert.sameValue(t, "key37_val47");
assert.sameValue(t.slice(2, 7), "y37_v");
assert.sameValue(t.toUpperCase().toLowerCase(), "key37_val47");
assert.sameValue(t.includes("key37"), true);
