/*---
description: String trim/slice/case/includes matrix case 27
esid: sec-ecmascript-language-expressions
---*/
const s = "  key27_val71  ";
const t = s.trim();
assert.sameValue(t, "key27_val71");
assert.sameValue(t.slice(2, 9), "y27_val");
assert.sameValue(t.toUpperCase().toLowerCase(), "key27_val71");
assert.sameValue(t.includes("key27"), true);
