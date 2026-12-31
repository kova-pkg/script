/*---
description: String trim/slice/case/includes matrix case 1
esid: sec-ecmascript-language-expressions
---*/
const s = "  key1_val17  ";
const t = s.trim();
assert.sameValue(t, "key1_val17");
assert.sameValue(t.slice(1, 6), "ey1_v");
assert.sameValue(t.toUpperCase().toLowerCase(), "key1_val17");
assert.sameValue(t.includes("key1"), true);
