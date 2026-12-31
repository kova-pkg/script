/*---
description: JSON round-trip matrix case 12
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":12,\"name\":\"item_12\",\"ok\":true,\"vals\":[12,13,14]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 12);
assert.sameValue(p.name, "item_12");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "12,13,14");
