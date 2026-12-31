/*---
description: String trim/slice/case/includes matrix case 28
esid: sec-ecmascript-language-expressions
---*/
const s = "  key28_val88  ";
const t = s.trim();
assert.sameValue(t, "key28_val88");
assert.sameValue(t.slice(3, 7), "28_v");
assert.sameValue(t.toUpperCase().toLowerCase(), "key28_val88");
assert.sameValue(t.includes("key28"), true);
