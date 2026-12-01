const test=require('node:test'),assert=require('node:assert/strict');
const {loadRecords,summarize}=require('../server');
test('normalizes, deduplicates, and treats invalid metrics as unavailable',()=>{const rows=loadRecords();assert.equal(rows.length,240);assert.ok(rows.every(r=>r.service===r.service.toLowerCase()));assert.ok(rows.some(r=>r.p95_ms===null));assert.ok(rows.some(r=>r.cost_usd===null));assert.equal(rows.filter(r=>r.date==='2026-10-12'&&r.service==='payments-api').length,1);});
test('weights error rate by request volume',()=>{const s=summarize([{requests:100,errors:10,cost_usd:2,p95_ms:100},{requests:900,errors:9,cost_usd:null,p95_ms:null}]);assert.equal(s.errorRate,1.9);assert.equal(s.cost,2);assert.equal(s.avgP95,100);});
