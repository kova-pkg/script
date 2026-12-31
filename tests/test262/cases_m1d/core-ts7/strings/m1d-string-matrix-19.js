/*---
description: String trim/slice/case/includes matrix case 19
esid: sec-ecmascript-language-expressions
---*/
const s = "  key19_val32  ";
const t = s.trim();
assert.sameValue(t, "key19_val32");
assert.sameValue(t.slice(4, 11), "9_val32");
assert.sameValue(t.toUpperCase().toLowerCase(), "key19_val32");
assert.sameValue(t.includes("key19"), true);
