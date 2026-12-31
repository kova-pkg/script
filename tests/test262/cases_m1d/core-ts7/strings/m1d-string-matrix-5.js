/*---
description: String trim/slice/case/includes matrix case 5
esid: sec-ecmascript-language-expressions
---*/
const s = "  key5_val85  ";
const t = s.trim();
assert.sameValue(t, "key5_val85");
assert.sameValue(t.slice(0, 5), "key5_");
assert.sameValue(t.toUpperCase().toLowerCase(), "key5_val85");
assert.sameValue(t.includes("key5"), true);
