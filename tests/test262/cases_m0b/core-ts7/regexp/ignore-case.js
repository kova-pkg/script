/*---
description: RegExp i flag performs case-insensitive ASCII matching
esid: sec-regexp-pattern-flags
features: [RegExp]
flags: []
---*/
assert.sameValue(/^hello$/i.test("HeLLo"), true);
assert.sameValue(/^hello$/.test("HeLLo"), false);
