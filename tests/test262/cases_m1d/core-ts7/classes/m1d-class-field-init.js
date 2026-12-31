/*---
description: Instance class field initializer
esid: sec-ecmascript-language-expressions
---*/
class Counter { count = 5; inc() { return ++this.count; } } const c = new Counter(); assert.sameValue(c.inc(), 6);
