/*---
description: String trim/slice/case/includes matrix case 47
esid: sec-ecmascript-language-expressions
---*/
const s = "  key47_val23  ";
const t = s.trim();
assert.sameValue(t, "key47_val23");
assert.sameValue(t.slice(2, 9), "y47_val");
assert.sameValue(t.toUpperCase().toLowerCase(), "key47_val23");
assert.sameValue(t.includes("key47"), true);
