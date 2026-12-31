/*---
description: String trim/slice/case/includes matrix case 39
esid: sec-ecmascript-language-expressions
---*/
const s = "  key39_val81  ";
const t = s.trim();
assert.sameValue(t, "key39_val81");
assert.sameValue(t.slice(4, 11), "9_val81");
assert.sameValue(t.toUpperCase().toLowerCase(), "key39_val81");
assert.sameValue(t.includes("key39"), true);
