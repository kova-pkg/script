/*---
description: String trim/slice/case/includes matrix case 49
esid: sec-ecmascript-language-expressions
---*/
const s = "  key49_val57  ";
const t = s.trim();
assert.sameValue(t, "key49_val57");
assert.sameValue(t.slice(4, 9), "9_val");
assert.sameValue(t.toUpperCase().toLowerCase(), "key49_val57");
assert.sameValue(t.includes("key49"), true);
