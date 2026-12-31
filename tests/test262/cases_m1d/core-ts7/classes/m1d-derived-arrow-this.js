/*---
description: Arrow inside derived ctor captures super-initialized this
esid: sec-ecmascript-language-expressions
---*/
class B { constructor(v) { this.v = v; } } class D extends B { constructor(v) { const get = () => this.v; super(v); this.fn = get; } } assert.sameValue(new D(99).fn(), 99);
