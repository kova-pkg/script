/*---
description: Subclass overrides parent method polymorphically
esid: sec-ecmascript-language-expressions
---*/
class Animal { speak() { return "?"; } } class Dog extends Animal { speak() { return "woof"; } } assert.sameValue(new Dog().speak(), "woof");
