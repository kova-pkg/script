/*---
description: JSON round-trip matrix case 14
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":14,\"name\":\"item_14\",\"ok\":true,\"vals\":[14,15,16]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 14);
assert.sameValue(p.name, "item_14");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "14,15,16");
