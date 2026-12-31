/*---
description: Private methods can be invoked from public class methods
esid: sec-class-definitions
features: [class-methods-private]
flags: []
---*/
class Formatter {
  #wrap(text) { return "[" + text + "]"; }
  format(text) { return this.#wrap(text.toUpperCase()); }
}
assert.sameValue(new Formatter().format("hi"), "[HI]");
