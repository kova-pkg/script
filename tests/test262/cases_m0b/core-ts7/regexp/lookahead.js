/*---
description: Positive and negative lookaheads assert following text without consuming it
esid: sec-assertion
features: [RegExp]
flags: []
---*/
// kova-expected-gap: lookahead assertions are rejected by x.script.ts linear-time tagged-NFA RegExp engine
assert.sameValue(/foo(?=bar)/.exec("foobar")[0], "foo");
assert.sameValue(/foo(?=bar)/.test("foobaz"), false);
assert.sameValue(/foo(?!bar)/.exec("foobaz")[0], "foo");
assert.sameValue(/foo(?!bar)/.test("foobar"), false);
