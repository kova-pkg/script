/*---
description: JSON round-trip matrix case 18
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":18,\"name\":\"item_18\",\"ok\":true,\"vals\":[18,19,20]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 18);
assert.sameValue(p.name, "item_18");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "18,19,20");
