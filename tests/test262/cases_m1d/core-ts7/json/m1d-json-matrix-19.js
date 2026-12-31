/*---
description: JSON round-trip matrix case 19
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":19,\"name\":\"item_19\",\"ok\":false,\"vals\":[19,20,21]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 19);
assert.sameValue(p.name, "item_19");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "19,20,21");
