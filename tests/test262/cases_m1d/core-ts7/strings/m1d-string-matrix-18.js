/*---
description: String trim/slice/case/includes matrix case 18
esid: sec-ecmascript-language-expressions
---*/
const s = "  key18_val15  ";
const t = s.trim();
assert.sameValue(t, "key18_val15");
assert.sameValue(t.slice(3, 9), "18_val");
assert.sameValue(t.toUpperCase().toLowerCase(), "key18_val15");
assert.sameValue(t.includes("key18"), true);
