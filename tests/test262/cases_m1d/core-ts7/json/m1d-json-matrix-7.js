/*---
description: JSON round-trip matrix case 7
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":7,\"name\":\"item_7\",\"ok\":false,\"vals\":[7,8,9]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 7);
assert.sameValue(p.name, "item_7");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "7,8,9");
