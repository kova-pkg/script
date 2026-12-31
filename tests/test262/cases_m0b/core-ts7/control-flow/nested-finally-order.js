/*---
description: Nested finally blocks unwind strictly from innermost to outermost
esid: sec-try-statement
features: [try-finally]
flags: []
---*/
const log = [];
function run() {
  try {
    try {
      log.push("inner-try");
      return 7;
    } finally {
      log.push("inner-finally");
    }
  } finally {
    log.push("outer-finally");
  }
}
assert.sameValue(run(), 7);
assert.compareArray(log, ["inner-try", "inner-finally", "outer-finally"]);
