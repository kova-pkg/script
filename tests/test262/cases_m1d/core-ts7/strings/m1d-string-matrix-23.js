/*---
description: String trim/slice/case/includes matrix case 23
esid: sec-ecmascript-language-expressions
---*/
const s = "  key23_val3  ";
const t = s.trim();
assert.sameValue(t, "key23_val3");
assert.sameValue(t.slice(3, 10), "23_val3");
assert.sameValue(t.toUpperCase().toLowerCase(), "key23_val3");
assert.sameValue(t.includes("key23"), true);
