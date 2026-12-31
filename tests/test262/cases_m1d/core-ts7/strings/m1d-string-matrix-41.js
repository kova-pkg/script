/*---
description: String trim/slice/case/includes matrix case 41
esid: sec-ecmascript-language-expressions
---*/
const s = "  key41_val18  ";
const t = s.trim();
assert.sameValue(t, "key41_val18");
assert.sameValue(t.slice(1, 6), "ey41_");
assert.sameValue(t.toUpperCase().toLowerCase(), "key41_val18");
assert.sameValue(t.includes("key41"), true);
