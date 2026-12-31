/*---
description: Subclass constructor invokes super() and methods call overridden super methods
esid: sec-class-definitions
features: [class]
flags: []
---*/
class Animal {
  constructor(name) { this.name = name; }
  speak() { return this.name + " makes a sound"; }
}
class Dog extends Animal {
  constructor(name, breed) { super(name); this.breed = breed; }
  speak() { return super.speak() + " (woof)"; }
}
const d = new Dog("Rex", "Lab");
assert.sameValue(d.speak(), "Rex makes a sound (woof)");
assert.sameValue(d instanceof Dog, true);
assert.sameValue(d instanceof Animal, true);
