/*---
description: Legacy octal integer literals are a SyntaxError in strict mode
esid: sec-literals-numeric-literals
features: [strict]
flags: [onlyStrict]
negative:
  phase: parse
  type: SyntaxError
---*/
// kova-expected-gap: strict-mode legacy octal literals are not rejected at parse time by x.script.ts
var n = 0755;
