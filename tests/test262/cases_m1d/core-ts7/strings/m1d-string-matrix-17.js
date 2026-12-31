/*---
description: String trim/slice/case/includes matrix case 17
esid: sec-ecmascript-language-expressions
---*/
const s = "  key17_val95  ";
const t = s.trim();
assert.sameValue(t, "key17_val95");
assert.sameValue(t.slice(2, 7), "y17_v");
assert.sameValue(t.toUpperCase().toLowerCase(), "key17_val95");
assert.sameValue(t.includes("key17"), true);
