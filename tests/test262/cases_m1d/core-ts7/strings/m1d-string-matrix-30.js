/*---
description: String trim/slice/case/includes matrix case 30
esid: sec-ecmascript-language-expressions
---*/
const s = "  key30_val25  ";
const t = s.trim();
assert.sameValue(t, "key30_val25");
assert.sameValue(t.slice(0, 6), "key30_");
assert.sameValue(t.toUpperCase().toLowerCase(), "key30_val25");
assert.sameValue(t.includes("key30"), true);
