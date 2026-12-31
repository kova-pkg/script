/*---
description: JSON round-trip matrix case 15
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":15,\"name\":\"item_15\",\"ok\":false,\"vals\":[15,16,17]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 15);
assert.sameValue(p.name, "item_15");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "15,16,17");
