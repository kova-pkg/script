/*---
description: JSON round-trip matrix case 1
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":1,\"name\":\"item_1\",\"ok\":false,\"vals\":[1,2,3]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 1);
assert.sameValue(p.name, "item_1");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "1,2,3");
