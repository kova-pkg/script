/*---
description: JSON round-trip matrix case 8
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":8,\"name\":\"item_8\",\"ok\":true,\"vals\":[8,9,10]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 8);
assert.sameValue(p.name, "item_8");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "8,9,10");
