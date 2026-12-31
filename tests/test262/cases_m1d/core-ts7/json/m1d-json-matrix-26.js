/*---
description: JSON round-trip matrix case 26
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":26,\"name\":\"item_26\",\"ok\":true,\"vals\":[26,27,28]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 26);
assert.sameValue(p.name, "item_26");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "26,27,28");
