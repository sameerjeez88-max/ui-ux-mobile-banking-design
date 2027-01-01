const test=require('node:test'); const assert=require('node:assert/strict');
const { taskSuccessRate }=require('./index.js');
test('taskSuccessRate worked example',()=>{ assert.equal(taskSuccessRate(18,20),90); });
