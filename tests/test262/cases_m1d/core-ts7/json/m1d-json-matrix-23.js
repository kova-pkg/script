/*---
description: JSON round-trip matrix case 23
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":23,\"name\":\"item_23\",\"ok\":false,\"vals\":[23,24,25]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 23);
assert.sameValue(p.name, "item_23");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "23,24,25");
