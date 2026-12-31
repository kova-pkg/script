/*---
description: String trim/slice/case/includes matrix case 34
esid: sec-ecmascript-language-expressions
---*/
const s = "  key34_val93  ";
const t = s.trim();
assert.sameValue(t, "key34_val93");
assert.sameValue(t.slice(4, 10), "4_val9");
assert.sameValue(t.toUpperCase().toLowerCase(), "key34_val93");
assert.sameValue(t.includes("key34"), true);
