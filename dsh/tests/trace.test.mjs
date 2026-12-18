import test from 'node:test'
import assert from 'node:assert/strict'
import {
  CLI_TRACE_RECORD, foldCliTrace,
} from '../src/cli-trace-state.mjs'
import {
  CliTrace, redactTraceText, summarizeToolInput, traceToolUpdate,
} from '../src/cli-trace.js'

test('trace summaries redact credentials and copy only allowlisted input hints', () => {
  const command = 'curl "https://x.test/a?x-signature=secretSig&q=ok" -H "Authorization: Bearer abcdefghijklmnop" --token supersecret'
  const redacted = redactTraceText(command, 500)
  assert.doesNotMatch(redacted, /secretSig|abcdefghijklmnop|supersecret/)
  assert.match(redacted, /\[REDACTED\]/)
  assert.doesNotMatch(redactTraceText('sk-1234567890abcdefghijklmnop'), /1234567890/)
  const summary = summarizeToolInput({
    command: 'git status --short', path: 'src/a.js', content: 'PRIVATE FILE BODY',
    env: { TOKEN: 'also-secret' },
  })
  assert.equal(summary, 'git status --short · src/a.js')
  assert.doesNotMatch(summary, /PRIVATE|also-secret/)
  assert.equal(summarizeToolInput({ content: 'PRIVATE FILE BODY' }), undefined)
  assert.equal(summarizeToolInput('{"pattern":"TODO"}'), 'TODO')
  const hint = traceToolUpdate({
    sessionUpdate: 'tool_call', toolCallId: 'call-1', title: '搜索相关工具',
    kind: 'search', status: 'in_progress', rawInput: { pattern: 'TODO', password: 'no-copy' },
  })
  assert.deepEqual(hint, { id: 'call-1', title: '搜索相关工具', kind: 'search', status: 'in_progress', summary: 'TODO' })
  assert.deepEqual(traceToolUpdate({
    sessionUpdate: 'tool_call_update', toolCallId: 'call-1', status: 'completed',
  }), { id: 'call-1', status: 'completed' })
  assert.equal(traceToolUpdate({ sessionUpdate: 'agent_thought_chunk' }), undefined)
})

test('trace projection merges tool updates into one card and finishes once', () => {
  let state = foldCliTrace(undefined, { phase: 'begin', traceId: 't1', model: 'flash', at: 1000 }, { seq: 10, time: 1000 })
  assert.equal(state.status, 'running')
  assert.equal(state.startedAt, 1000)
  state = foldCliTrace(state, {
    phase: 'tool', traceId: 't1', at: 1100,
    tool: { id: 'a', title: '搜索相关工具', kind: 'search', status: 'in_progress', summary: 'glob *.js' },
  }, { seq: 11, time: 1100 })
  state = foldCliTrace(state, {
    phase: 'tool', traceId: 't1', at: 1800, tool: { id: 'a', status: 'completed' },
  }, { seq: 12, time: 1800 })
  assert.equal(state.tools.length, 1)
  assert.deepEqual(state.tools[0], { id: 'a', title: '搜索相关工具', kind: 'search', status: 'completed', summary: 'glob *.js' })
  state = foldCliTrace(state, { phase: 'finish', traceId: 't1', status: 'completed', at: 2500, durationMs: 1500 }, { seq: 13, time: 2500 })
  assert.equal(state.status, 'completed')
  assert.equal(state.durationMs, 1500)
  assert.equal(foldCliTrace(state, { phase: 'finish', traceId: 't1', status: 'failed', at: 9999 }, { seq: 14 }).status, 'completed')
  assert.equal(state.seq, 10)
  assert.equal(foldCliTrace(undefined, { phase: 'tool', traceId: 'late' }, { seq: 2 }), undefined)
  assert.equal(foldCliTrace(state, { phase: 'tool', traceId: 'other' }, { seq: 15 }), state)
  state = foldCliTrace({ ...state, status: 'running' }, { phase: 'tool', traceId: 't1', tool: { id: 'b', kind: 'execute', status: 'pending' } }, { seq: 16 })
  assert.equal(state.tools[1].kind, 'execute')
})

test('CliTrace records native updates only for the bound turn, skips bridge calls, and degrades safely', async () => {
  const records = []
  let seq = 100
  const session = { id: 'session-one' }
  const ctx = { get: name => name === 'sessions' ? { get: id => id === 'session-one' ? session : undefined } : undefined }
  const trace = new CliTrace({
    ctx, logger: { warn: () => { throw new Error('unexpected warning') } },
    loadAppender: async () => (target, type, data) => {
      assert.equal(target, session)
      assert.equal(type, CLI_TRACE_RECORD)
      assert.doesNotThrow(() => JSON.stringify(data))
      records.push(structuredClone(data))
      return ++seq
    },
  })
  const handle = await trace.begin('session-one', { model: 'DeepSeek CLI' })
  assert.equal(records.length, 1)
  assert.equal(records[0].phase, 'begin')
  assert.equal(records[0].model, 'DeepSeek CLI')
  assert.equal(handle.update({ sessionKey: 'session-one', origin: 'bridge', update: {
    sessionUpdate: 'tool_call', toolCallId: 'bridge', title: 'dsh_tools / edit', kind: 'other', status: 'pending',
  } }), false)
  assert.equal(handle.update({ sessionKey: 'other-session', update: {
    sessionUpdate: 'tool_call', toolCallId: 'x', title: 'Read', kind: 'read', status: 'in_progress',
  } }), false)
  assert.equal(handle.update({ sessionKey: 'session-one', origin: 'native', update: {
    sessionUpdate: 'tool_call', toolCallId: 'native-1', title: '搜索相关工具', kind: 'search',
    status: 'in_progress', rawInput: { pattern: 'foo', content: 'not persisted' },
  } }), true)
  assert.equal(handle.update({ sessionKey: 'session-one', origin: 'native', update: {
    sessionUpdate: 'tool_call_update', toolCallId: 'native-1', status: 'completed',
  } }), true)
  // A repeated no-op snapshot must not add another log record.
  assert.equal(handle.update({ sessionKey: 'session-one', origin: 'native', update: {
    sessionUpdate: 'tool_call_update', toolCallId: 'native-1', status: 'completed',
  } }), false)
  assert.equal(await handle.finish({ status: 'completed' }), true)
  assert.equal(records.length, 4)
  assert.deepEqual(records.map(r => r.phase), ['begin', 'tool', 'tool', 'finish'])
  assert.equal(records[1].tool.summary, 'foo')
  assert.doesNotMatch(JSON.stringify(records), /not persisted/)
  assert.equal(records[3].status, 'completed')
  assert.ok(records[3].durationMs >= 0)
  assert.equal(await handle.finish({ status: 'failed' }), false)
  assert.equal(records.length, 4)
  let state
  for (const [index, record] of records.entries()) state = foldCliTrace(state, record, { seq: 101 + index, time: record.at })
  assert.equal(state.status, 'completed')
  assert.deepEqual(state.tools[0], { id: 'native-1', title: '搜索相关工具', kind: 'search', status: 'completed', summary: 'foo' })

  const noop = await trace.begin('missing-session')
  assert.equal(await noop.finish(), false)
  const failed = new CliTrace({ ctx, logger: { warn: () => {} }, loadAppender: async () => { throw new Error('offline') } })
  const unavailable = await failed.begin('session-one')
  assert.equal(unavailable.update, undefined)
  assert.equal(await unavailable.finish(), false)
})
