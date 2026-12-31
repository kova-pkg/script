/*---
description: JSON round-trip matrix case 6
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":6,\"name\":\"item_6\",\"ok\":true,\"vals\":[6,7,8]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 6);
assert.sameValue(p.name, "item_6");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "6,7,8");
