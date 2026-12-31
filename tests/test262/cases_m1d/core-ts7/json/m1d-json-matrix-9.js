/*---
description: JSON round-trip matrix case 9
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":9,\"name\":\"item_9\",\"ok\":false,\"vals\":[9,10,11]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 9);
assert.sameValue(p.name, "item_9");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "9,10,11");
