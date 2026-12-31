/*---
description: String trim/slice/case/includes matrix case 4
esid: sec-ecmascript-language-expressions
---*/
const s = "  key4_val68  ";
const t = s.trim();
assert.sameValue(t, "key4_val68");
assert.sameValue(t.slice(4, 8), "_val");
assert.sameValue(t.toUpperCase().toLowerCase(), "key4_val68");
assert.sameValue(t.includes("key4"), true);
