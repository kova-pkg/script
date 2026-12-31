/*---
description: String trim/slice/case/includes matrix case 40
esid: sec-ecmascript-language-expressions
---*/
const s = "  key40_val1  ";
const t = s.trim();
assert.sameValue(t, "key40_val1");
assert.sameValue(t.slice(0, 4), "key4");
assert.sameValue(t.toUpperCase().toLowerCase(), "key40_val1");
assert.sameValue(t.includes("key40"), true);
