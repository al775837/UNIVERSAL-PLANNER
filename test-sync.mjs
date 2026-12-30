import assert from 'node:assert/strict';
import {reconcile,recordKey} from './calendar-sync.mjs';
const k=recordKey('event','one'),a={kind:'event',payload:{id:'one',title:'A'},revision:1,deleted:false},b={...a,payload:{id:'one',title:'B'}},c={...a,payload:{id:'one',title:'C'},revision:2};
assert.equal(reconcile({[k]:a},{[k]:b},{[k]:a}).push.length,1);
assert.equal(reconcile({[k]:a},{[k]:a},{[k]:c}).pull.length,1);
assert.equal(reconcile({[k]:a},{[k]:b},{[k]:c}).conflicts.length,1);
assert.equal(reconcile({[k]:a},{},{[k]:a}).push.length,1);
assert.equal(reconcile({[k]:a},{[k]:b},{[k]:{...a,deleted:true,revision:2}}).conflicts.length,1);
console.log('5 sync reconciliation assertions passed');
