import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {
  parseLocalTrajectoryDelta, readLocalTrajectoryTurn, snapshotLocalTrajectories,
} from '../src/cli-local-trajectory.mjs'
import { CliTrace } from '../src/cli-trace.js'
import { CLI_TRACE_RECORD, foldCliTrace } from '../src/cli-trace-state.mjs'

function makeFixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dbw-local-trail-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const workspace = path.join(root, 'account-or-workspace', 'workspace', '.sessions')
  const main = path.join(workspace, '38461073235755266', 'agents', 'm_main', 'system')
  const title = path.join(workspace, '38461089146722818', 'agents', 'm_title', 'system')
  fs.mkdirSync(main, { recursive: true })
  fs.mkdirSync(title, { recursive: true })
  const files = {
    root,
    mainTrajectory: path.join(main, 'trajectory.jsonl'),
    mainAssignment: path.join(main, 'assignment.md'),
    titleTrajectory: path.join(title, 'trajectory.jsonl'),
    titleAssignment: path.join(title, 'assignment.md'),
  }
  fs.writeFileSync(files.mainTrajectory, '')
  fs.writeFileSync(files.titleTrajectory, '')
  fs.writeFileSync(files.titleAssignment, '# Assignment\nGenerate the session title from this JSON array of human messages: [{"seq":10,"text":"你好哇今天星期几，"}]')
  return files
}

function writeMainAssignment(files, prompt, policy = true) {
  fs.writeFileSync(files.mainAssignment, `${policy ? '【DSH 工具桥】优先调用 dsh_tools。\n' : ''}## 需求\n${prompt}\n`)
}

const jsonl = rows => rows.map(row => JSON.stringify(row)).join('\n') + '\n'

test('local trajectory reader enriches only the newly appended main-agent tool calls and redacts credentials', t => {
  const files = makeFixture(t)
  const prompt = '你好哇今天星期几，'
  writeMainAssignment(files, prompt, true)
  const startedAt = Date.now() - 20
  const baseline = snapshotLocalTrajectories(files.root)
  assert.equal(baseline.get(files.mainTrajectory), 0)
  fs.appendFileSync(files.mainTrajectory, jsonl([
    { role: 'assistant', tool_calls: [{ id: 'local-call-1', type: 'function', function: { name: 'get_current_time', arguments: { format: 'human', timezone: 'Asia/Shanghai' } } }] },
    { role: 'tool', tool_call_id: 'local-call-1', content: JSON.stringify({ timezone: 'Asia/Shanghai', datetime_human: '2026年12月19日 星期六 上午 10:12:55', token: 'no-copy' }), image_link_list: ['https://x.test/a.png?x-signature=secretSig&keep=1'] },
  ]))
  const first = readLocalTrajectoryTurn({ root: files.root, startedAt, prompt, hasToolPolicy: true, baseline, now: Date.now() + 50 })
  assert.ok(first)
  assert.equal(first.sessionId, '38461073235755266')
  assert.equal(first.calls.length, 1)
  assert.equal(first.calls[0].name, 'get_current_time')
  assert.deepEqual(first.calls[0].input, { format: 'human', timezone: 'Asia/Shanghai' })
  assert.equal(first.calls[0].output.content.datetime_human, '2026年12月19日 星期六 上午 10:12:55')
  assert.equal(first.calls[0].output.content.token, '[REDACTED]')
  assert.doesNotMatch(JSON.stringify(first.calls[0].output.meta), /secretSig/)
  // The title-auxiliary call contains the user's text too, but is never picked.
  const secondBaseline = snapshotLocalTrajectories(files.root)
  fs.appendFileSync(files.mainTrajectory, jsonl([
    { role: 'assistant', tool_calls: [{ id: 'local-call-2', type: 'function', function: { name: 'PowerShell', arguments: JSON.stringify({ command: 'Get-Date', password: 'no-copy-arg' }) } }] },
    { role: 'tool', tool_call_id: 'local-call-2', content: 'Command output body', extra_meta: 7 },
  ]))
  const second = readLocalTrajectoryTurn({ root: files.root, startedAt, prompt, hasToolPolicy: true, baseline: secondBaseline, now: Date.now() + 50 })
  assert.ok(second)
  assert.equal(second.calls.length, 1)
  assert.equal(second.calls[0].name, 'PowerShell')
  assert.deepEqual(second.calls[0].input, { command: 'Get-Date', password: '[REDACTED]' })
  assert.equal(second.calls[0].output.content, 'Command output body')
  assert.deepEqual(second.calls[0].output.meta, { extra_meta: 7 })
  assert.doesNotMatch(JSON.stringify(second), /no-copy/)
})

test('local trajectory matching skips ambiguous, stale or title-auxiliary assignments and ignores partial trailing JSON', t => {
  const files = makeFixture(t)
  const prompt = '同一句提示'
  writeMainAssignment(files, prompt, false)
  const startedAt = Date.now() - 20
  const baseline = snapshotLocalTrajectories(files.root)
  fs.appendFileSync(files.mainTrajectory, jsonl([
    { role: 'assistant', tool_calls: [{ id: 'c', function: { name: 'Read', arguments: { file_path: 'a.txt' } } }] },
    { role: 'tool', tool_call_id: 'c', content: 'ok' },
  ]) + '{"role":"assistant","tool_calls":[{"id":"partial"')
  const partial = readLocalTrajectoryTurn({ root: files.root, startedAt, prompt, baseline, now: Date.now() + 50 })
  assert.equal(partial.calls.length, 1)
  // Main turns with tools require the DSH bridge policy marker.
  assert.equal(readLocalTrajectoryTurn({ root: files.root, startedAt, prompt, hasToolPolicy: true, baseline, now: Date.now() + 50 }), undefined)
  // A second main assignment for the same prompt makes attribution ambiguous.
  const other = path.join(files.root, 'account-or-workspace', 'workspace', '.sessions', '999', 'agents', 'm_other', 'system')
  fs.mkdirSync(other, { recursive: true })
  fs.writeFileSync(path.join(other, 'trajectory.jsonl'), '')
  fs.writeFileSync(path.join(other, 'assignment.md'), `## 需求\n${prompt}\n`)
  assert.equal(readLocalTrajectoryTurn({ root: files.root, startedAt, prompt, baseline, now: Date.now() + 50 }), undefined)
  // A snapshot taken after the turn cannot attribute old bytes again.
  const after = snapshotLocalTrajectories(files.root)
  assert.equal(readLocalTrajectoryTurn({ root: files.root, startedAt, prompt, baseline: after, now: Date.now() + 50 }), undefined)
})

test('local parser pairs parallel calls/results by id, filters bridge aliases and tolerates malformed lines', () => {
  const calls = parseLocalTrajectoryDelta([
    'not json',
    JSON.stringify({ role: 'assistant', tool_calls: [
      { id: 'a', function: { name: 'mcp__dsh_tools__read', arguments: '{"file_path":"secret-dsh"}' } },
      { id: 'b', function: { name: 'get_current_time', arguments: '{"timezone":"UTC"}' } },
      { id: 'c', function: { name: 'Search', arguments: { pattern: 'TODO' } } },
    ] }),
    JSON.stringify({ role: 'tool', tool_call_id: 'c', content: 'no matches' }),
    JSON.stringify({ role: 'tool', tool_call_id: 'b', content: '{"time":"12:00"}' }),
    JSON.stringify({ role: 'tool', tool_call_id: 'missing', content: 'ignored' }),
  ].join('\n'))
  assert.deepEqual(calls.map(call => call.name), ['get_current_time', 'Search'])
  assert.deepEqual(calls[0].input, { timezone: 'UTC' })
  assert.deepEqual(calls[0].output.content, { time: '12:00' })
  assert.equal(calls[1].output.content, 'no matches')
  assert.doesNotMatch(JSON.stringify(calls), /secret-dsh/)
})

function traceSetup(t, localPollMs = 60_000) {
  const files = makeFixture(t)
  const records = []
  let seq = 0
  const ctx = { get: name => name === 'sessions' ? { get: () => ({ id: 'session-one' }) } : undefined }
  const trace = new CliTrace({
    ctx, localTrajectoryRoot: files.root, localPollMs,
    logger: { warn: () => { throw new Error('unexpected trace warning') } },
    loadAppender: async () => (_session, type, data) => {
      assert.equal(type, CLI_TRACE_RECORD)
      records.push(structuredClone(data))
      return ++seq
    },
  })
  return { files, records, trace }
}

test('CliTrace finish merges official CLI-local tool name/args/result only when counts match the ACP native tools', async t => {
  const { files, records, trace } = traceSetup(t)
  const prompt = '请查一下当前时间'
  writeMainAssignment(files, prompt, true)
  const handle = await trace.begin('session-one', { model: 'DeepSeek CLI', prompt, hasToolPolicy: true })
  const update = (patch, extra = {}) => handle.update({ sessionKey: 'session-one', ...extra, update: patch })
  update({ sessionUpdate: 'agent_thought_chunk', content: { type: 'text', text: '需要读取系统时间。' } })
  update({ sessionUpdate: 'tool_call', toolCallId: 'acp-native-1', title: '正在获取精确时间', kind: 'other', status: 'in_progress' }, { origin: 'native' })
  update({ sessionUpdate: 'tool_call_update', toolCallId: 'acp-native-1', title: '已获取精确时间', status: 'completed' }, { origin: 'native' })
  update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: '现在10点12分。' } })
  fs.appendFileSync(files.mainTrajectory, jsonl([
    { role: 'assistant', tool_calls: [{ id: 'local-native-1', type: 'function', function: { name: 'get_current_time', arguments: { format: 'human', timezone: 'Asia/Shanghai' } } }] },
    { role: 'tool', tool_call_id: 'local-native-1', content: JSON.stringify({ datetime_human: '2026年12月19日 星期六 上午 10:12:55' }), image_link_list: [] },
  ]))
  assert.equal(await handle.finish({ status: 'completed' }), true)
  assert.deepEqual(records.map(record => record.phase), ['begin', 'thought', 'tool', 'tool', 'answer', 'tool', 'finish'])
  const localDelta = records[5].tool
  assert.equal(localDelta.id, 'acp-native-1')
  assert.equal(localDelta.local.name, 'get_current_time')
  assert.deepEqual(localDelta.local.input, { format: 'human', timezone: 'Asia/Shanghai' })
  assert.equal(localDelta.local.output.content.datetime_human, '2026年12月19日 星期六 上午 10:12:55')
  let state
  for (const record of records) state = foldCliTrace(state, record, { seq: record.at, time: record.at })
  assert.equal(state.tools.length, 1)
  assert.equal(state.tools[0].title, '已获取精确时间')
  assert.equal(state.tools[0].local.name, 'get_current_time')
  assert.equal(state.tools[0].history.length, 2)
  assert.equal(state.tools[0].local, records[5].tool.local)
})

test('CliTrace leaves ACP-only evidence intact when local trajectory calls do not match native call count', async t => {
  const { files, records, trace } = traceSetup(t)
  const prompt = '同时做两件事'
  writeMainAssignment(files, prompt, false)
  const handle = await trace.begin('session-one', { model: 'DeepSeek CLI', prompt, hasToolPolicy: false })
  const update = patch => handle.update({ sessionKey: 'session-one', origin: 'native', update: patch })
  update({ sessionUpdate: 'tool_call', toolCallId: 'one', title: '读取 A', kind: 'read', status: 'in_progress' })
  update({ sessionUpdate: 'tool_call', toolCallId: 'two', title: '读取 B', kind: 'read', status: 'in_progress' })
  update({ sessionUpdate: 'tool_call_update', toolCallId: 'one', status: 'completed' })
  update({ sessionUpdate: 'tool_call_update', toolCallId: 'two', status: 'completed' })
  fs.appendFileSync(files.mainTrajectory, jsonl([
    { role: 'assistant', tool_calls: [{ id: 'only-one', function: { name: 'Read', arguments: { file_path: 'A' } } }] },
    { role: 'tool', tool_call_id: 'only-one', content: 'A body' },
  ]))
  await handle.finish({ status: 'completed' })
  assert.equal(records.some(record => record.tool?.local), false)
  assert.deepEqual(records.map(record => record.phase), ['begin', 'tool', 'tool', 'tool', 'tool', 'finish'])
})

test('live trace polling reveals real tool name/args during the run, then fills result once without duplicates', async t => {
  const { files, records, trace } = traceSetup(t)
  const prompt = '请查一下当前目录并汇报'
  writeMainAssignment(files, prompt, true)
  const handle = await trace.begin('session-one', { model: 'DeepSeek CLI', prompt, hasToolPolicy: true })
  const native = (patch, extra = {}) => handle.update({ sessionKey: 'session-one', origin: 'native', ...extra, update: patch })
  assert.equal(native({ sessionUpdate: 'tool_call', toolCallId: 'native-live', title: '继续处理任务中', kind: 'read', status: 'in_progress' }), true)
  assert.equal(records.at(-1).stepStart, true)
  const firstLine = { role: 'assistant', tool_calls: [{ id: 'local-live', type: 'function', function: { name: 'PowerShell', arguments: { command: 'Get-ChildItem -Force' } } }] }
  fs.appendFileSync(files.mainTrajectory, jsonl([firstLine]))
  assert.equal(handle.syncLocal(), true)
  let localRecords = records.filter(record => record.tool?.local)
  assert.equal(localRecords.length, 1)
  assert.equal(localRecords[0].stepStart, false)
  assert.equal(localRecords[0].tool.id, 'native-live')
  assert.equal(localRecords[0].tool.local.name, 'PowerShell')
  assert.deepEqual(localRecords[0].tool.local.input, { command: 'Get-ChildItem -Force' })
  assert.equal(localRecords[0].tool.local.output, undefined)
  // Identical poll while the result is not yet available emits nothing.
  assert.equal(handle.syncLocal(), false)
  assert.equal(native({ sessionUpdate: 'tool_call_update', toolCallId: 'native-live', title: '已继续处理任务', status: 'completed' }), true)
  assert.equal(records.at(-1).stepStart, false)
  fs.appendFileSync(files.mainTrajectory, jsonl([{ role: 'tool', tool_call_id: 'local-live', content: 'result body from CLI', extra: 1 }]))
  assert.equal(handle.syncLocal(), true)
  localRecords = records.filter(record => record.tool?.local)
  assert.equal(localRecords.length, 2)
  assert.equal(localRecords[1].tool.local.output.content, 'result body from CLI')
  assert.equal(localRecords[1].tool.local.output.meta.extra, 1)
  assert.equal(handle.syncLocal(), false)
  assert.equal(await handle.finish({ status: 'completed' }), true)
  assert.equal(records.filter(record => record.tool?.local).length, 2)
  const final = foldCliTrace(undefined, records[0], { seq: 1, time: records[0].at })
  let state = final
  for (const record of records.slice(1)) state = foldCliTrace(state, record, { seq: 1, time: record.at })
  assert.equal(state.tools.length, 1)
  assert.equal(state.tools[0].local.name, 'PowerShell')
  assert.equal(state.tools[0].local.output.content, 'result body from CLI')
  assert.equal(state.tools[0].status, 'completed')
  assert.ok(state.tools[0].durationMs >= 0)
})

test('live enhancement waits for exact local/ACP count and closes unfinished step on a failed turn', async t => {
  const { files, records, trace } = traceSetup(t)
  const prompt = '执行两个工具'
  writeMainAssignment(files, prompt, true)
  const handle = await trace.begin('session-one', { model: 'DeepSeek CLI', prompt, hasToolPolicy: true })
  const native = patch => handle.update({ sessionKey: 'session-one', origin: 'native', update: patch })
  native({ sessionUpdate: 'tool_call', toolCallId: 'native-a', title: '继续处理任务中', kind: 'read', status: 'in_progress' })
  fs.appendFileSync(files.mainTrajectory, jsonl([
    { role: 'assistant', tool_calls: [
      { id: 'local-a', function: { name: 'PowerShell', arguments: { command: 'Get-Date' } } },
      { id: 'local-b', function: { name: 'Read', arguments: { file_path: 'a.txt' } } },
    ] },
    { role: 'tool', tool_call_id: 'local-a', content: 'date' },
  ]))
  // Local has two calls, ACP has only one: never shift local-b onto native-a.
  assert.equal(handle.syncLocal(), false)
  assert.equal(records.some(record => record.tool?.local), false)
  native({ sessionUpdate: 'tool_call', toolCallId: 'native-b', title: '读取文件内容', kind: 'read', status: 'in_progress' })
  assert.equal(handle.syncLocal(), true)
  const locals = records.filter(record => record.tool?.local).map(record => [record.tool.id, record.tool.local.name])
  assert.deepEqual(locals, [['native-a', 'PowerShell'], ['native-b', 'Read']])
  // native-b never receives a completion notification; finish closes it.
  assert.equal(await handle.finish({ status: 'failed' }), true)
  const cancellation = records.find(record => record.tool?.id === 'native-b' && record.tool?.status === 'cancelled')
  assert.equal(cancellation.tool.id, 'native-b')
  let state
  for (const [index, record] of records.entries()) state = foldCliTrace(state, record, { seq: index, time: record.at })
  assert.equal(state.status, 'failed')
  assert.equal(state.tools[1].status, 'cancelled')
  assert.ok(Number.isFinite(state.tools[1].durationMs))
})
