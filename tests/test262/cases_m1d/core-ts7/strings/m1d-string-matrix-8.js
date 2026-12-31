/*---
description: String trim/slice/case/includes matrix case 8
esid: sec-ecmascript-language-expressions
---*/
const s = "  key8_val39  ";
const t = s.trim();
assert.sameValue(t, "key8_val39");
assert.sameValue(t.slice(3, 7), "8_va");
assert.sameValue(t.toUpperCase().toLowerCase(), "key8_val39");
assert.sameValue(t.includes("key8"), true);
