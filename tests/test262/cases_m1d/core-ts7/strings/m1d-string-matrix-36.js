/*---
description: String trim/slice/case/includes matrix case 36
esid: sec-ecmascript-language-expressions
---*/
const s = "  key36_val30  ";
const t = s.trim();
assert.sameValue(t, "key36_val30");
assert.sameValue(t.slice(1, 5), "ey36");
assert.sameValue(t.toUpperCase().toLowerCase(), "key36_val30");
assert.sameValue(t.includes("key36"), true);
