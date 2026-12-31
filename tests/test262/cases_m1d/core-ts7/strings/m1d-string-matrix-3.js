/*---
description: String trim/slice/case/includes matrix case 3
esid: sec-ecmascript-language-expressions
---*/
const s = "  key3_val51  ";
const t = s.trim();
assert.sameValue(t, "key3_val51");
assert.sameValue(t.slice(3, 10), "3_val51");
assert.sameValue(t.toUpperCase().toLowerCase(), "key3_val51");
assert.sameValue(t.includes("key3"), true);
