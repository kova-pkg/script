/*---
description: A return statement in finally overrides a return from try
esid: sec-try-statement-runtime-semantics-evaluation
features: [try-finally]
flags: []
---*/
function f() {
  try {
    return "from-try";
  } finally {
    return "from-finally";
  }
}
assert.sameValue(f(), "from-finally");
