/*---
description: JSON.parse decodes null, booleans, numbers, and escaped strings
esid: sec-json.parse
features: [JSON]
flags: []
---*/
assert.sameValue(JSON.parse("null"), null);
assert.sameValue(JSON.parse("true"), true);
assert.sameValue(JSON.parse("false"), false);
assert.sameValue(JSON.parse("-12.5"), -12.5);
assert.sameValue(JSON.parse('"a\\nb\\t\\""'), 'a\nb\t"');
