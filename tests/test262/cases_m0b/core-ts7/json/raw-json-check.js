/*---
description: JSON.isRawJSON distinguishes JSON.rawJSON results from plain objects
esid: sec-json.israwjson
features: [json-parse-with-source]
flags: []
---*/
const raw = JSON.rawJSON("9007199254740993");
assert.sameValue(JSON.isRawJSON(raw), true);
assert.sameValue(JSON.isRawJSON({ rawJSON: "123" }), false);
assert.sameValue(JSON.stringify({ id: raw }), '{"id":9007199254740993}');
