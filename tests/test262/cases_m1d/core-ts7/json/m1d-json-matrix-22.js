/*---
description: JSON round-trip matrix case 22
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":22,\"name\":\"item_22\",\"ok\":true,\"vals\":[22,23,24]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 22);
assert.sameValue(p.name, "item_22");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "22,23,24");
