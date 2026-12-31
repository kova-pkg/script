/*---
description: JSON round-trip matrix case 20
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":20,\"name\":\"item_20\",\"ok\":true,\"vals\":[20,21,22]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 20);
assert.sameValue(p.name, "item_20");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "20,21,22");
