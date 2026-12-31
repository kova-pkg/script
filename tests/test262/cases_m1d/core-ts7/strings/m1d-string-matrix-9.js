/*---
description: String trim/slice/case/includes matrix case 9
esid: sec-ecmascript-language-expressions
---*/
const s = "  key9_val56  ";
const t = s.trim();
assert.sameValue(t, "key9_val56");
assert.sameValue(t.slice(4, 9), "_val5");
assert.sameValue(t.toUpperCase().toLowerCase(), "key9_val56");
assert.sameValue(t.includes("key9"), true);
