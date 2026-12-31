/*---
description: String trim/slice/case/includes matrix case 38
esid: sec-ecmascript-language-expressions
---*/
const s = "  key38_val64  ";
const t = s.trim();
assert.sameValue(t, "key38_val64");
assert.sameValue(t.slice(3, 9), "38_val");
assert.sameValue(t.toUpperCase().toLowerCase(), "key38_val64");
assert.sameValue(t.includes("key38"), true);
