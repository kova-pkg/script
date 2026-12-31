/*---
description: String trim/slice/case/includes matrix case 45
esid: sec-ecmascript-language-expressions
---*/
const s = "  key45_val86  ";
const t = s.trim();
assert.sameValue(t, "key45_val86");
assert.sameValue(t.slice(0, 5), "key45");
assert.sameValue(t.toUpperCase().toLowerCase(), "key45_val86");
assert.sameValue(t.includes("key45"), true);
