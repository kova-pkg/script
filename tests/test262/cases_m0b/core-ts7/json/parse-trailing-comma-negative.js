/*---
description: JSON.parse rejects trailing commas in arrays and objects with SyntaxError
esid: sec-json.parse
features: [JSON]
flags: []
---*/
assert.throws(SyntaxError, () => JSON.parse("[1,2,]"));
assert.throws(SyntaxError, () => JSON.parse('{"a":1,}'));
