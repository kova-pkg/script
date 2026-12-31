/*---
description: RegExp.escape neutralizes all regex metacharacters for literal matching
esid: sec-regexp.escape
features: [regexp-escaping]
flags: []
---*/
const raw = "a+b*c?(d)[e]{f}^g$h|i.j\\k";
const re = new RegExp("^" + RegExp.escape(raw) + "$");
assert.sameValue(re.test(raw), true);
assert.sameValue(re.test(raw.replace(".", "X")), false);
