/*---
description: JSON.parse rejects single-quoted strings with SyntaxError
esid: sec-json.parse
features: [JSON]
flags: []
---*/
assert.throws(SyntaxError, () => JSON.parse("'hello'"));
