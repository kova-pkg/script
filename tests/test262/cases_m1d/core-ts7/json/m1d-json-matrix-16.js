/*---
description: JSON round-trip matrix case 16
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":16,\"name\":\"item_16\",\"ok\":true,\"vals\":[16,17,18]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 16);
assert.sameValue(p.name, "item_16");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "16,17,18");
