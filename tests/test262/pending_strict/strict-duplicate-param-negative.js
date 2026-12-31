/*---
description: Duplicate formal parameter names are a SyntaxError in strict mode
esid: sec-function-definitions-static-semantics-early-errors
features: [strict]
flags: [onlyStrict]
negative:
  phase: parse
  type: SyntaxError
---*/
// kova-expected-gap: strict-mode duplicate parameter names are not rejected at parse time by x.script.ts
function bad(a, a) { return a; }
