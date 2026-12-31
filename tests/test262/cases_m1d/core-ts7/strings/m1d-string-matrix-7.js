/*---
description: String trim/slice/case/includes matrix case 7
esid: sec-ecmascript-language-expressions
---*/
const s = "  key7_val22  ";
const t = s.trim();
assert.sameValue(t, "key7_val22");
assert.sameValue(t.slice(2, 9), "y7_val2");
assert.sameValue(t.toUpperCase().toLowerCase(), "key7_val22");
assert.sameValue(t.includes("key7"), true);
