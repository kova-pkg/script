/*---
description: String trim/slice/case/includes matrix case 35
esid: sec-ecmascript-language-expressions
---*/
const s = "  key35_val13  ";
const t = s.trim();
assert.sameValue(t, "key35_val13");
assert.sameValue(t.slice(0, 7), "key35_v");
assert.sameValue(t.toUpperCase().toLowerCase(), "key35_val13");
assert.sameValue(t.includes("key35"), true);
