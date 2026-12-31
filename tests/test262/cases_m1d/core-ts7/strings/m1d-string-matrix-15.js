/*---
description: String trim/slice/case/includes matrix case 15
esid: sec-ecmascript-language-expressions
---*/
const s = "  key15_val61  ";
const t = s.trim();
assert.sameValue(t, "key15_val61");
assert.sameValue(t.slice(0, 7), "key15_v");
assert.sameValue(t.toUpperCase().toLowerCase(), "key15_val61");
assert.sameValue(t.includes("key15"), true);
