/*---
description: String trim/slice/case/includes matrix case 24
esid: sec-ecmascript-language-expressions
---*/
const s = "  key24_val20  ";
const t = s.trim();
assert.sameValue(t, "key24_val20");
assert.sameValue(t.slice(4, 8), "4_va");
assert.sameValue(t.toUpperCase().toLowerCase(), "key24_val20");
assert.sameValue(t.includes("key24"), true);
