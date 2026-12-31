/*---
description: JSON round-trip matrix case 21
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":21,\"name\":\"item_21\",\"ok\":false,\"vals\":[21,22,23]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 21);
assert.sameValue(p.name, "item_21");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "21,22,23");
