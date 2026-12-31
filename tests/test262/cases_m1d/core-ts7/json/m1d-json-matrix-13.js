/*---
description: JSON round-trip matrix case 13
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":13,\"name\":\"item_13\",\"ok\":false,\"vals\":[13,14,15]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 13);
assert.sameValue(p.name, "item_13");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "13,14,15");
