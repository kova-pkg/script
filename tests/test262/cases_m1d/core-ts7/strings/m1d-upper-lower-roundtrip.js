/*---
description: Case conversion leaves digits and punctuation intact
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("Ab1-Cd2!".toLowerCase().toUpperCase(), "AB1-CD2!");
