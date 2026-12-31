/*---
description: JSON round-trip matrix case 10
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":10,\"name\":\"item_10\",\"ok\":true,\"vals\":[10,11,12]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 10);
assert.sameValue(p.name, "item_10");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "10,11,12");
