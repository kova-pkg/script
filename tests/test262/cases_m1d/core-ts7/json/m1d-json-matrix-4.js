/*---
description: JSON round-trip matrix case 4
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":4,\"name\":\"item_4\",\"ok\":true,\"vals\":[4,5,6]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 4);
assert.sameValue(p.name, "item_4");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "4,5,6");
