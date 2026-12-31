/*---
description: String trim/slice/case/includes matrix case 20
esid: sec-ecmascript-language-expressions
---*/
const s = "  key20_val49  ";
const t = s.trim();
assert.sameValue(t, "key20_val49");
assert.sameValue(t.slice(0, 4), "key2");
assert.sameValue(t.toUpperCase().toLowerCase(), "key20_val49");
assert.sameValue(t.includes("key20"), true);
