/*---
description: Rethrowing inside catch reaches outer catch
esid: sec-ecmascript-language-expressions
---*/
const log = []; try { try { throw 1; } catch (e) { log.push("inner"); throw e + 1; } } catch (e) { log.push("outer:" + e); } assert.sameValue(log.join(","), "inner,outer:2");
