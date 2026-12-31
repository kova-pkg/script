/*---
description: String trim/slice/case/includes matrix case 42
esid: sec-ecmascript-language-expressions
---*/
const s = "  key42_val35  ";
const t = s.trim();
assert.sameValue(t, "key42_val35");
assert.sameValue(t.slice(2, 8), "y42_va");
assert.sameValue(t.toUpperCase().toLowerCase(), "key42_val35");
assert.sameValue(t.includes("key42"), true);
