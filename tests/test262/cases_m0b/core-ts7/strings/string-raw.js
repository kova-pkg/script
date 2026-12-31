/*---
description: String.raw returns raw template literal text with interleaved substitutions
esid: sec-string.raw
features: [String.raw]
flags: []
---*/
assert.sameValue(String.raw`a\nb${1 + 2}c\td`, "a\\nb3c\\td");
