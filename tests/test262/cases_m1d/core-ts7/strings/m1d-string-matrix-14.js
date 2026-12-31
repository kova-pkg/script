/*---
description: String trim/slice/case/includes matrix case 14
esid: sec-ecmascript-language-expressions
---*/
const s = "  key14_val44  ";
const t = s.trim();
assert.sameValue(t, "key14_val44");
assert.sameValue(t.slice(4, 10), "4_val4");
assert.sameValue(t.toUpperCase().toLowerCase(), "key14_val44");
assert.sameValue(t.includes("key14"), true);
