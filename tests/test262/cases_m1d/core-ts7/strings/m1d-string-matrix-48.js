/*---
description: String trim/slice/case/includes matrix case 48
esid: sec-ecmascript-language-expressions
---*/
const s = "  key48_val40  ";
const t = s.trim();
assert.sameValue(t, "key48_val40");
assert.sameValue(t.slice(3, 7), "48_v");
assert.sameValue(t.toUpperCase().toLowerCase(), "key48_val40");
assert.sameValue(t.includes("key48"), true);
