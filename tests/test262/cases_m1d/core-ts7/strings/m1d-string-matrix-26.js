/*---
description: String trim/slice/case/includes matrix case 26
esid: sec-ecmascript-language-expressions
---*/
const s = "  key26_val54  ";
const t = s.trim();
assert.sameValue(t, "key26_val54");
assert.sameValue(t.slice(1, 7), "ey26_v");
assert.sameValue(t.toUpperCase().toLowerCase(), "key26_val54");
assert.sameValue(t.includes("key26"), true);
