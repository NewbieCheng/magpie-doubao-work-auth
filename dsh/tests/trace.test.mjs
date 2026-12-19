import test from 'node:test'
import assert from 'node:assert/strict'
import {
  CLI_TRACE_RECORD, buildCliTracePhases, foldCliTrace, foldCliToolStep,
  toolActionSummary, toolCleanDetails, toolDisplayName, toolIconKind,
} from '../src/cli-trace-state.mjs'
import {
  CliTrace, MAX_TRACE_TEXT, clipTraceText, redactSensitiveText, redactTraceText,
  sanitizeTraceValue, summarizeToolInput, traceToolUpdate,
} from '../src/cli-trace.js'

test('trace text redaction covers headers, token prefixes, JSON/log fields and URL signatures', () => {
  const raw = [
    'curl "https://x.test/a?x-signature=secretSig&q=ok"',
    '-H "Authorization: Bearer abcdefghijklmnop"',
    '--token supersecret',
    'PASSWORD="two words"',
    '{"refresh_token":"jsonSecretValue","note":"keep this"}',
    'cookie=abc123; api_key: value456',
    'ghp_' + '123456789012345678901234567890123456',
    'sk-' + '1234567890abcdefghijklmnop',
  ].join('\n')
  const redacted = redactSensitiveText(raw)
  for (const secret of ['secretSig', 'abcdefghijklmnop', 'supersecret', 'two words', 'jsonSecretValue', 'abc123', 'value456', 'ghp_1234567890', 'sk-1234567890']) {
    assert.doesNotMatch(redacted, new RegExp(secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  }
  assert.match(redacted, /note":"keep this/)
  assert.equal(redactTraceText('  hello\n\tworld  ', 100), 'hello world')
})

test('trace clipping and structured sanitization keep unknown fields but bound huge/deep values explicitly', () => {
  const clipped = clipTraceText('x'.repeat(MAX_TRACE_TEXT + 123), MAX_TRACE_TEXT)
  assert.match(clipped, /已截断：保留 48,000 \/ 48,123 字符/)
  const sanitized = sanitizeTraceValue({
    command: 'git status --short', content: 'FULL FILE BODY', nested: { keep: [1, true, null] },
    password: 'no-copy', nested_token: 'also-no-copy', deep: { a: { b: { c: { d: { e: { f: { g: { h: 1 } } } } } } } },
  })
  assert.equal(sanitized.command, 'git status --short')
  assert.equal(sanitized.content, 'FULL FILE BODY')
  assert.deepEqual(sanitized.nested, { keep: [1, true, null] })
  assert.equal(sanitized.password, '[REDACTED]')
  assert.equal(sanitized.nested_token, 'also-no-copy')
  assert.match(JSON.stringify(sanitized.deep), /max depth/)
  assert.equal(summarizeToolInput({ command: 'git status --short', path: 'src/a.js', content: 'PRIVATE' }), 'git status --short · src/a.js')
  assert.equal(summarizeToolInput({ content: 'not shown in compact hint' }), undefined)
  assert.equal(summarizeToolInput('{"pattern":"TODO"}'), 'TODO')
})

test('traceToolUpdate preserves full args/results/content/unknown fields and redacts credentials', () => {
  const update = {
    sessionUpdate: 'tool_call', toolCallId: 'call-1', title: '搜索相关工具 Authorization: Bearer abcdefghijklmnop',
    kind: 'search', status: 'in_progress',
    rawInput: { command: 'rg TODO src', path: 'src/a.js', pattern: 'TODO', content: 'full input body', password: 'no-copy' },
    rawOutput: { stdout: 'full output body', token: 'no-copy-output' },
    content: [{ type: 'text', text: 'full content body' }],
    locations: [{ path: 'src/a.js', line: 7 }],
    customField: { keep: true, secret: 'no-copy-extra' },
  }
  const hint = traceToolUpdate(update)
  assert.equal(hint.id, 'call-1')
  assert.equal(hint.kind, 'search')
  assert.equal(hint.status, 'in_progress')
  assert.doesNotMatch(hint.title, /abcdefghijklmnop/)
  assert.match(hint.title, /搜索相关工具/)
  assert.equal(hint.summary, 'rg TODO src · src/a.js')
  assert.equal(hint.input.content, 'full input body')
  assert.equal(hint.input.password, '[REDACTED]')
  assert.equal(hint.output.stdout, 'full output body')
  assert.equal(hint.output.token, '[REDACTED]')
  assert.equal(hint.content[0].text, 'full content body')
  assert.deepEqual(hint.locations, [{ path: 'src/a.js', line: 7 }])
  assert.deepEqual(hint.extra, { customField: { keep: true, secret: '[REDACTED]' } })
  assert.deepEqual(traceToolUpdate({ sessionUpdate: 'tool_call_update', toolCallId: 'call-1', status: 'completed' }), { id: 'call-1', status: 'completed' })
  assert.equal(traceToolUpdate({ sessionUpdate: 'agent_thought_chunk' }), undefined)
})

function seeded(tools = []) {
  const events = [
    { phase: 'begin', traceId: 'trace-1', model: 'DeepSeek CLI', at: 1000 },
    ...tools,
  ]
  let state
  for (const [index, payload] of events.entries()) state = foldCliTrace(state, payload, { seq: 10 + index, time: payload.at })
  return state
}

test('fold keeps every tool transition, complete input/output and duration; thoughts/plans/answer/finish fold too', () => {
  let state = seeded([{
    phase: 'tool', traceId: 'trace-1', at: 1100,
    tool: {
      id: 'c1', title: '正在获取精确时间', kind: 'other', status: 'in_progress',
      input: { timezone: 'Asia/Shanghai', note: 'full argument' }, summary: 'Asia/Shanghai',
    },
  }])
  assert.deepEqual(state.thoughts, [])
  assert.deepEqual(state.plans, [])
  state = foldCliTrace(state, {
    phase: 'tool', traceId: 'trace-1', at: 1188,
    tool: { id: 'c1', title: '已获取精确时间', status: 'completed', output: { now: '2026-12-19T10:12:55+08:00' } },
  }, { seq: 12, time: 1188 })
  assert.equal(state.tools.length, 1)
  assert.equal(state.tools[0].startedAt, 1100)
  assert.equal(state.tools[0].endedAt, 1188)
  assert.equal(state.tools[0].durationMs, 88)
  assert.equal(state.tools[0].title, '已获取精确时间')
  assert.deepEqual(state.tools[0].input, { timezone: 'Asia/Shanghai', note: 'full argument' })
  assert.deepEqual(state.tools[0].output, { now: '2026-12-19T10:12:55+08:00' })
  assert.equal(state.tools[0].history.length, 2)
  assert.deepEqual(state.tools[0].history.map(item => [item.at, item.title, item.status]), [
    [1100, '正在获取精确时间', 'in_progress'], [1188, '已获取精确时间', 'completed'],
  ])
  const duplicate = foldCliTrace(state, {
    phase: 'tool', traceId: 'trace-1', at: 1188, tool: { id: 'c1', title: '已获取精确时间', status: 'completed' },
  }, { seq: 13, time: 1188 })
  assert.equal(duplicate, state)
  state = foldCliTrace(state, { phase: 'thought', traceId: 'trace-1', at: 1300, startedAt: 1200, text: '第一步\n第二步' }, { seq: 14, time: 1300 })
  assert.deepEqual(state.thoughts, [{ startedAt: 1200, at: 1300, text: '第一步\n第二步' }])
  state = foldCliTrace(state, { phase: 'plan', traceId: 'trace-1', at: 1350, entries: [{ content: '核对时间', status: 'completed' }] }, { seq: 15, time: 1350 })
  assert.equal(state.plans.length, 1)
  state = foldCliTrace(state, { phase: 'answer', traceId: 'trace-1', at: 1400 }, { seq: 16, time: 1400 })
  assert.equal(state.answer.startedAt, 1400)
  const conflict = foldCliTrace(state, { phase: 'thought', traceId: 'other', text: 'wrong trace' }, { seq: 17 })
  assert.equal(conflict, state)
  state = foldCliTrace(state, { phase: 'finish', traceId: 'trace-1', status: 'completed', at: 2400, durationMs: 1400, answerChars: 46, answerLastAt: 2390 }, { seq: 18, time: 2400 })
  assert.equal(state.status, 'completed')
  assert.equal(state.durationMs, 1400)
  assert.equal(state.endedAt, 2400)
  assert.equal(state.answer.chars, 46)
  assert.equal(state.answer.lastAt, 2390)
  assert.equal(foldCliTrace(state, { phase: 'finish', traceId: 'trace-1', status: 'failed', at: 9999 }, { seq: 19 }).status, 'completed')
  assert.equal(foldCliTrace(undefined, { phase: 'tool', traceId: 'late' }, { seq: 2 }), undefined)
})

test('version-1 tool-only records still project with inferred durations and phase timing', () => {
  const base = 1797646359690
  let state = foldCliTrace(undefined, { version: 1, phase: 'begin', traceId: 'v1', at: base }, { seq: 18, time: base })
  state = foldCliTrace(state, { version: 1, phase: 'tool', traceId: 'v1', at: base + 15967, tool: { id: 't', title: '正在获取精确时间', kind: 'other', status: 'in_progress' } }, { seq: 19, time: base + 15967 })
  state = foldCliTrace(state, { version: 1, phase: 'tool', traceId: 'v1', at: base + 16055, tool: { id: 't', title: '已获取精确时间', kind: 'other', status: 'completed' } }, { seq: 20, time: base + 16055 })
  state = foldCliTrace(state, { version: 1, phase: 'finish', traceId: 'v1', status: 'completed', at: base + 19351, durationMs: 19351 }, { seq: 22, time: base + 19351 })
  const phases = buildCliTracePhases(state)
  assert.deepEqual(phases.map(phase => [phase.type, phase.durationMs]), [['gap', 15967], ['tool', 88], ['answer', 3296]])
  assert.equal(phases[0].label, '分析与规划')
  assert.equal(phases[0].missingText, true)
  assert.equal(phases[1].tool.title, '已获取精确时间')
  assert.equal(phases[1].tool.history.length, 2)
  assert.equal(phases[2].chars, 0)
  assert.equal(phases.reduce((sum, phase) => sum + phase.durationMs, 0), 19351)
})

test('phase builder interleaves real thoughts and gaps, plans, tools, final answer and running tail', () => {
  const base = 10_000
  let state = seeded([])
  assert.ok(state)
  state = { ...state, startedAt: base }
  state = foldCliTrace(state, { phase: 'thought', traceId: 'trace-1', at: base + 300, startedAt: base + 100, text: '真实返回的思考' }, { seq: 30, time: base + 300 })
  state = foldCliTrace(state, { phase: 'plan', traceId: 'trace-1', at: base + 350, entries: [{ content: '执行工具', status: 'pending' }] }, { seq: 31, time: base + 350 })
  state = foldCliTrace(state, { phase: 'tool', traceId: 'trace-1', at: base + 500, tool: { id: 't', title: '读取文件', kind: 'read', status: 'in_progress' } }, { seq: 32, time: base + 500 })
  state = foldCliTrace(state, { phase: 'tool', traceId: 'trace-1', at: base + 700, tool: { id: 't', status: 'completed', output: { ok: true } } }, { seq: 33, time: base + 700 })
  state = foldCliTrace(state, { phase: 'answer', traceId: 'trace-1', at: base + 800 }, { seq: 34, time: base + 800 })
  state = foldCliTrace(state, { phase: 'finish', traceId: 'trace-1', at: base + 1000, status: 'completed', durationMs: 1000, answerChars: 12 }, { seq: 35, time: base + 1000 })
  let phases = buildCliTracePhases(state)
  assert.deepEqual(phases.map(phase => phase.type), ['gap', 'thought', 'plan', 'gap', 'tool', 'answer'])
  assert.deepEqual(phases.map(phase => phase.durationMs === undefined ? null : phase.durationMs), [100, 200, null, 150, 200, 300])
  assert.equal(phases[1].text, '真实返回的思考')
  assert.equal(phases[2].entries[0].content, '执行工具')
  assert.equal(phases[5].chars, 12)
  // Gaps shorter than the 100ms display threshold are intentionally omitted.
  assert.equal(phases.reduce((sum, phase) => sum + (phase.durationMs ?? 0), 0), 950)
  const live = { ...state, status: 'running', endedAt: undefined, durationMs: undefined, answer: { chars: 0 } }
  phases = buildCliTracePhases(live, { now: base + 1400 })
  assert.equal(phases.at(-1).type, 'answer')
  assert.equal(phases.at(-1).running, true)
  assert.equal(phases.at(-1).label, 'CLI 正在分析/处理中')
  // The live tail starts after the last observed tool ended (+700ms) and
  // covers everything up to the caller's clock (+1400ms).
  assert.equal(phases.at(-1).durationMs, 700)
})

test('CliTrace records thoughts verbatim (redacted), every tool transition, answer and finish only for bound turn', async () => {
  const records = []
  let seq = 100
  const session = { id: 'session-one' }
  const ctx = { get: name => name === 'sessions' ? { get: id => id === 'session-one' ? session : undefined } : undefined }
  const trace = new CliTrace({
    ctx, localTrajectoryRoot: null, logger: { warn: () => { throw new Error('unexpected warning') } },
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
  assert.equal(records[0].version, 2)
  assert.equal(records[0].model, 'DeepSeek CLI')
  const update = (patch, extra = {}) => handle.update({ sessionKey: 'session-one', ...extra, update: patch })
  assert.equal(handle.update({ sessionKey: 'session-one', origin: 'bridge', update: {
    sessionUpdate: 'tool_call', toolCallId: 'bridge', title: 'dsh_tools / edit', kind: 'other', status: 'pending',
  } }), false)
  assert.equal(handle.update({ sessionKey: 'other-session', update: {
    sessionUpdate: 'tool_call', toolCallId: 'x', title: 'Read', kind: 'read', status: 'in_progress',
  } }), false)
  // Real returned thought stays verbatim except explicit credential redaction;
  // it is buffered until the next visible event so it does not add one session
  // record per tiny token chunk.
  assert.equal(update({ sessionUpdate: 'agent_thought_chunk', content: { type: 'text', text: '先核对时区。\nHeader: Bearer abcdefghijklmnop\n' } }), false)
  assert.equal(records.length, 1)
  assert.equal(update({
    sessionUpdate: 'plan', entries: [{ content: '获取当前时间', status: 'in_progress', priority: 'high' }],
  }), true)
  assert.deepEqual(records.map(record => record.phase), ['begin', 'thought', 'plan'])
  assert.match(records[1].text, /^先核对时区。\nHeader: Bearer \[REDACTED\]\n$/)
  assert.equal(update({
    sessionUpdate: 'tool_call', toolCallId: 'native-1', title: '正在获取精确时间', kind: 'other', status: 'in_progress',
    rawInput: { timezone: 'Asia/Shanghai', password: 'no-copy', content: 'full native arg body' }, rawOutput: { early: true },
  }, { origin: 'native' }), true)
  assert.equal(update({
    sessionUpdate: 'tool_call_update', toolCallId: 'native-1', title: '已获取精确时间', status: 'completed',
    rawOutput: { now: '2026-12-19T10:12:55+08:00', token: 'no-copy-output' },
    content: [{ type: 'text', text: '工具返回正文' }], locations: [{ path: 'time.txt', line: 1 }], customField: 'kept',
  }, { origin: 'native' }), true)
  // Repeating an identical completed snapshot adds no duplicate record.
  assert.equal(update({ sessionUpdate: 'tool_call_update', toolCallId: 'native-1', title: '已获取精确时间', status: 'completed' }, { origin: 'native' }), false)
  assert.equal(update({ sessionUpdate: 'agent_thought_chunk', content: { type: 'text', text: '第二步思考' } }), false)
  assert.equal(update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: '你好' } }), true)
  assert.equal(update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: '呀' } }), false)
  assert.equal(records.at(-1).phase, 'answer')
  assert.equal(await handle.finish({ status: 'completed' }), true)
  assert.equal(records.length, 8)
  assert.deepEqual(records.map(record => record.phase), ['begin', 'thought', 'plan', 'tool', 'tool', 'thought', 'answer', 'finish'])
  assert.equal(records[5].text, '第二步思考')
  assert.equal(records[6].phase, 'answer')
  assert.equal(records[7].answerChars, 3)
  assert.equal(records[3].tool.input.content, 'full native arg body')
  assert.equal(records[3].tool.input.password, '[REDACTED]')
  assert.equal(records[3].tool.output.early, true)
  assert.equal(records[4].tool.output.now, '2026-12-19T10:12:55+08:00')
  assert.equal(records[4].tool.output.token, '[REDACTED]')
  assert.equal(records[4].tool.content[0].text, '工具返回正文')
  assert.equal(records[4].tool.extra.customField, 'kept')
  assert.doesNotMatch(JSON.stringify(records), /no-copy|abcdefghijklmnop/)
  assert.equal(await handle.finish({ status: 'failed' }), false)
  assert.equal(records.length, 8)
  let state
  for (const [index, record] of records.entries()) state = foldCliTrace(state, record, { seq: 101 + index, time: record.at })
  assert.equal(state.status, 'completed')
  assert.equal(state.tools[0].durationMs, records[4].at - records[3].at)
  assert.equal(state.tools[0].history.length, 2)
  assert.equal(state.thoughts.length, 2)
  assert.equal(state.plans.length, 1)
  assert.equal(state.answer.chars, 3)
  assert.equal(state.tools[0].output.token, '[REDACTED]')
  const phases = buildCliTracePhases(state)
  assert.ok(phases.some(phase => phase.type === 'thought' && phase.text.includes('先核对时区')))
  assert.ok(phases.some(phase => phase.type === 'plan'))
  assert.ok(phases.some(phase => phase.type === 'tool' && phase.tool.output.now))
  assert.equal(phases.at(-1).type, 'answer')
  const noop = await trace.begin('missing-session')
  assert.equal(await noop.finish(), false)
  const failed = new CliTrace({ ctx, localTrajectoryRoot: null, logger: { warn: () => {} }, loadAppender: async () => { throw new Error('offline') } })
  const unavailable = await failed.begin('session-one')
  assert.equal(unavailable.update, undefined)
  assert.equal(await unavailable.finish(), false)
})

test('per-tool projection creates and updates only its own tool; terminal finish closes unresolved tools as cancelled', () => {
  let step = foldCliToolStep(undefined, {
    phase: 'tool', traceId: 'trace-step', at: 5000, tool: { id: 'native-1', title: '继续处理任务中', kind: 'read', status: 'in_progress' },
  }, { seq: 41, time: 5000 })
  assert.equal(step.seq, 41)
  assert.equal(step.tools.length, 1)
  assert.equal(step.tools[0].startedAt, 5000)
  step = foldCliToolStep(step, {
    phase: 'tool', traceId: 'trace-step', at: 5808, stepStart: false,
    tool: { id: 'native-1', local: { name: 'PowerShell', callId: 'local-1', input: { command: 'Get-ChildItem' } } },
  }, { seq: 42, time: 5808 })
  assert.equal(step.tools.length, 1)
  assert.equal(step.tools[0].local.name, 'PowerShell')
  assert.equal(step.tools[0].durationMs, undefined)
  step = foldCliToolStep(step, {
    phase: 'tool', traceId: 'trace-step', at: 6400,
    tool: { id: 'native-1', title: '已继续处理任务', status: 'completed', output: 'done' },
  }, { seq: 43, time: 6400 })
  assert.equal(step.tools[0].durationMs, 1400)
  assert.equal(step.tools[0].local.name, 'PowerShell')
  assert.equal(step.tools[0].output, 'done')
  assert.equal(step.tools[0].history.length, 2)
  assert.equal(foldCliToolStep(step, { phase: 'thought', text: 'x' }), step)
  // A turn ending while a tool is still running must not leave a spinner forever.
  const running = foldCliToolStep(undefined, {
    phase: 'tool', traceId: 'trace-live', at: 1000, tool: { id: 't', title: '正在读取', kind: 'read', status: 'in_progress' },
  }, { seq: 7, time: 1000 })
  const cancelled = foldCliToolStep(running, { phase: 'tool', traceId: 'trace-live', at: 2500, tool: { id: 't', status: 'cancelled' } }, { seq: 8, time: 2500 })
  assert.equal(cancelled.tools[0].status, 'cancelled')
  assert.equal(cancelled.tools[0].durationMs, 1500)
})

test('native-style presentation prefers real tool names, maps inaccurate ACP kinds by real tool, and removes empty/duplicate results', () => {
  const powershell = {
    title: '继续处理任务', kind: 'read', status: 'completed', summary: '',
    local: {
      name: 'PowerShell', input: { command: 'Get-ChildItem -Force\r\nSelect-Object Name' },
      output: { content: { stdout: 'files' }, meta: { exit_code: 0 } },
    },
    output: '', content: [], locations: [],
  }
  assert.equal(toolDisplayName(powershell), 'PowerShell')
  assert.equal(toolIconKind(powershell), 'terminal')
  assert.equal(toolActionSummary(powershell), 'Get-ChildItem -Force')
  let clean = toolCleanDetails(powershell)
  assert.deepEqual(clean.input, { command: 'Get-ChildItem -Force\r\nSelect-Object Name' })
  assert.deepEqual(clean.result, { stdout: 'files' })
  assert.equal(clean.error, undefined)
  assert.equal(clean.locations, undefined)
  assert.deepEqual(clean.localMeta, { exit_code: 0 })
  const search = { title: '搜索相关工具', kind: 'other', local: { name: 'tool_search', input: { query: '积分 余额' } } }
  assert.equal(toolIconKind(search), 'tools')
  assert.equal(toolActionSummary(search), '积分 余额')
  assert.equal(toolDisplayName(search), 'tool_search')
  const grep = { title: '正在查找', kind: 'read', local: { name: 'Grep', input: { pattern: 'credits?|balance', path: 'src' } } }
  assert.equal(toolIconKind(grep), 'search')
  assert.equal(toolActionSummary(grep), 'credits?|balance')
  const read = { title: '读取文件内容', kind: 'read', output: 'hello', content: [{ type: 'content', content: { type: 'text', text: 'hello' } }] }
  assert.equal(toolIconKind(read), 'read')
  assert.equal(toolActionSummary(read), '')
  assert.equal(toolCleanDetails(read).result, 'hello')
  const empty = toolCleanDetails({ title: '搜索相关工具', status: 'completed', output: '   ', content: [], locations: [], extra: {}, error: '' })
  assert.equal(empty.result, undefined)
  assert.equal(empty.input, undefined)
  assert.equal(empty.locations, undefined)
  assert.equal(empty.extra, undefined)
  assert.equal(empty.error, undefined)
  const failed = toolCleanDetails({ status: 'failed', error: 'permission denied', history: [
    { at: 1, title: '正在执行', status: 'in_progress' }, { at: 2, title: '正在执行', status: 'completed' }, { at: 3, title: '执行失败', status: 'failed' },
  ] })
  assert.equal(failed.error, 'permission denied')
  assert.equal(failed.transitions.length, 3)
})
