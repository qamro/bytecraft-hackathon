import assert from 'node:assert/strict'
import { parseStart, getState } from '../src/countdown.ts'
const s = parseStart('2027-02-05T18:00:00+01:00')
assert.equal(s, Date.UTC(2027,1,5,17))
assert.equal(parseStart('2027-02-05T18:00:00'), null)
assert.equal(getState(null,72,0).phase, 'tba')
assert.deepEqual(getState(s,72,s-90061000).parts, [1,1,1,1])
assert.equal(getState(s,72,s).phase, 'live')
assert.deepEqual(getState(s,72,s).parts, [3,0,0,0])
assert.equal(getState(s,72,s+72*3600000).phase, 'ended')
assert.deepEqual(getState(s,72,s+1e10).parts, [0,0,0,0])
console.log('countdown checks passed')
