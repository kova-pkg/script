/*---
description: JSON round-trip matrix case 17
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":17,\"name\":\"item_17\",\"ok\":false,\"vals\":[17,18,19]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 17);
assert.sameValue(p.name, "item_17");
assert.sameValue(p.ok, false);
assert.sameValue(p.vals.join(","), "17,18,19");
