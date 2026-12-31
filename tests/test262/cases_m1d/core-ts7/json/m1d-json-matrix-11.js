/*---
description: JSON round-trip matrix case 11
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":11,\"name\":\"item_11\",\"ok\":false,\"vals\":[11,12,13]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 11);
assert.sameValue(p.name, "item_11");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "11,12,13");
