/*---
description: Subclass calls super() and super.method()
esid: sec-ecmascript-language-expressions
---*/
class Base { constructor(n) { this.n = n; } describe() { return "base:" + this.n; } } class Sub extends Base { constructor(n) { super(n * 2); } describe() { return super.describe() + ":sub"; } } assert.sameValue(new Sub(5).describe(), "base:10:sub");
