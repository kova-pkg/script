/*---
description: JSON round-trip matrix case 25
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":25,\"name\":\"item_25\",\"ok\":false,\"vals\":[25,26,27]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 25);
assert.sameValue(p.name, "item_25");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "25,26,27");
