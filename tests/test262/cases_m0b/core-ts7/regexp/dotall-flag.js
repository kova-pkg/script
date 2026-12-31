/*---
description: RegExp s flag allows dot to match newline characters
esid: sec-regexp-pattern-flags
features: [regexp-dotall]
flags: []
---*/
assert.sameValue(/a.b/.test("a\nb"), false);
assert.sameValue(/a.b/s.test("a\nb"), true);
