/*---
description: JSON round-trip matrix case 5
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":5,\"name\":\"item_5\",\"ok\":false,\"vals\":[5,6,7]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 5);
assert.sameValue(p.name, "item_5");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "5,6,7");
