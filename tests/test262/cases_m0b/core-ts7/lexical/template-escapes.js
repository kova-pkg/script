/*---
description: Template literals decode standard escapes while preserving literal newlines
esid: sec-template-literals
features: [template]
flags: []
---*/
const multi = `line1
line2`;
assert.sameValue(multi, "line1\nline2");
assert.sameValue(`\x41\u0042\u{43}`, "ABC");
assert.sameValue(`\`\$`, "`$");
