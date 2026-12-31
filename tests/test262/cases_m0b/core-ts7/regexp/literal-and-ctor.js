/*---
description: RegExp literals and constructor produce equivalent matchers
esid: sec-regexp-constructor
features: [RegExp]
flags: []
---*/
const re1 = /foo\d+/;
const re2 = new RegExp("foo\\d+");
assert.sameValue(re1.test("foo42"), true);
assert.sameValue(re2.test("foo42"), true);
assert.sameValue(re1.test("bar42"), false);
