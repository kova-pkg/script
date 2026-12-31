/*---
description: String trim/slice/case/includes matrix case 46
esid: sec-ecmascript-language-expressions
---*/
const s = "  key46_val6  ";
const t = s.trim();
assert.sameValue(t, "key46_val6");
assert.sameValue(t.slice(1, 7), "ey46_v");
assert.sameValue(t.toUpperCase().toLowerCase(), "key46_val6");
assert.sameValue(t.includes("key46"), true);
