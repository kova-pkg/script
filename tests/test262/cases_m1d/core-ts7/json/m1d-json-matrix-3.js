/*---
description: JSON round-trip matrix case 3
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":3,\"name\":\"item_3\",\"ok\":false,\"vals\":[3,4,5]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 3);
assert.sameValue(p.name, "item_3");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "3,4,5");
