import assert from 'node:assert/strict'
import { roleText, nextTypingFrame } from '../src/typing.js'

let frame = { length: 0, deleting: false }
for (let length = 1; length <= roleText.length; length++) {
  frame = nextTypingFrame(frame, roleText.length)
  assert.equal(frame.length, length)
  assert.equal(frame.delay, length === roleText.length ? 1200 : 80)
}
assert.equal(frame.deleting, true)
for (let length = roleText.length - 1; length >= 0; length--) {
  frame = nextTypingFrame(frame, roleText.length)
  assert.equal(frame.length, length)
  assert.equal(frame.delay, length === 0 ? 400 : 40)
}
assert.equal(frame.deleting, false)
console.log('Typing cycle checks passed.')
