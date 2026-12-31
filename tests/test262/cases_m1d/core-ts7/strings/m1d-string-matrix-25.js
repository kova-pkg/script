/*---
description: String trim/slice/case/includes matrix case 25
esid: sec-ecmascript-language-expressions
---*/
const s = "  key25_val37  ";
const t = s.trim();
assert.sameValue(t, "key25_val37");
assert.sameValue(t.slice(0, 5), "key25");
assert.sameValue(t.toUpperCase().toLowerCase(), "key25_val37");
assert.sameValue(t.includes("key25"), true);
