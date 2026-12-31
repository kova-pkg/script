/*---
description: String trim/slice/case/includes matrix case 10
esid: sec-ecmascript-language-expressions
---*/
const s = "  key10_val73  ";
const t = s.trim();
assert.sameValue(t, "key10_val73");
assert.sameValue(t.slice(0, 6), "key10_");
assert.sameValue(t.toUpperCase().toLowerCase(), "key10_val73");
assert.sameValue(t.includes("key10"), true);
