/*---
description: RegExp alternation selects the leftmost alternative at the earliest position
esid: sec-disjunction
features: [RegExp]
flags: []
---*/
assert.sameValue(/cat|dog/.exec("my dog and cat")[0], "dog");
assert.sameValue(/ab|abc/.exec("abc")[0], "ab");
