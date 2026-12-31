/*---
description: String trim/slice/case/includes matrix case 43
esid: sec-ecmascript-language-expressions
---*/
const s = "  key43_val52  ";
const t = s.trim();
assert.sameValue(t, "key43_val52");
assert.sameValue(t.slice(3, 10), "43_val5");
assert.sameValue(t.toUpperCase().toLowerCase(), "key43_val52");
assert.sameValue(t.includes("key43"), true);
