/*---
description: JSON round-trip matrix case 2
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":2,\"name\":\"item_2\",\"ok\":true,\"vals\":[2,3,4]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 2);
assert.sameValue(p.name, "item_2");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "2,3,4");
