/*---
description: JSON round-trip matrix case 24
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":24,\"name\":\"item_24\",\"ok\":true,\"vals\":[24,25,26]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 24);
assert.sameValue(p.name, "item_24");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "24,25,26");
