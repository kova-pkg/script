/*---
description: Three-level class inheritance chain
esid: sec-ecmascript-language-expressions
---*/
class A { f() { return 1; } } class B extends A { f() { return super.f() + 10; } } class C extends B { f() { return super.f() + 100; } } assert.sameValue(new C().f(), 111);
