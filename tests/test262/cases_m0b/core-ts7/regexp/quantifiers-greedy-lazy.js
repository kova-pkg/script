/*---
description: Greedy quantifiers consume maximally while lazy quantifiers stop as early as possible
esid: sec-quantifier
features: [RegExp]
flags: []
---*/
assert.sameValue(/a+/.exec("aaaa")[0], "aaaa");
assert.sameValue(/a+?/.exec("aaaa")[0], "a");
assert.sameValue(/a{2,3}/.exec("aaaaa")[0], "aaa");
assert.sameValue(/colou?r/.test("color"), true);
assert.sameValue(/colou?r/.test("colour"), true);
