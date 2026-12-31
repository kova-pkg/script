/*---
description: JSON round-trip matrix case 0
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":0,\"name\":\"item_0\",\"ok\":true,\"vals\":[0,1,2]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 0);
assert.sameValue(p.name, "item_0");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "0,1,2");
