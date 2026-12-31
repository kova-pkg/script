/*---
description: JSON round-trip matrix case 29
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":29,\"name\":\"item_29\",\"ok\":false,\"vals\":[29,30,31]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 29);
assert.sameValue(p.name, "item_29");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "29,30,31");
