/*---
description: JSON round-trip matrix case 27
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":27,\"name\":\"item_27\",\"ok\":false,\"vals\":[27,28,29]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 27);
assert.sameValue(p.name, "item_27");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "27,28,29");
