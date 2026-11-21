import type { Register } from 'claude-code'

// Hides tool-call rows in the terminal transcript. Only the drawing changes: the model still
// reads every result, and the ctrl+o transcript (isExpanded) draws the engine's own rows in full.
// A call that failed stays as one short red line; one the user interrupted as one dim line.
// A carnivore MCP call draws one "/// carnivore: <sentence>" line (red "///", the hook mark's red), and
// "Calling /// carnivore..." while it is still running; cross-talk
// in and out draws "/// carnivore: cross-talk [from|to <name>]: <text>".
// A load guard denial (src/core/pack/jobs/precheck_hook.py) draws no red line of any kind: the gray
// "PreToolUse:Bash says: /// ..." row already carries the words, so its errored copy is left out here.

type Call = { tool: string; isRunning?: boolean; isErrored: boolean; isInterrupted: boolean; output?: unknown }

const MAX = 140

// "PreToolUse:Bash hook error: /// text", with an optional "Error: " lead and an optional ANSI colour on the mark.
const DENIAL = /^(?:Error: )?\s*PreToolUse:[\w.-]+ hook error: (?:\x1b\[[0-9;]*m)?\/\/\/(?:\x1b\[[0-9;]*m)?(?:\s|$)/

// The text of a call's output, whatever shape it arrives in (string, { stderr } or { stdout }).
const rawText = (output: unknown): string => {
  const o = output as { stderr?: unknown; stdout?: unknown } | null
  return typeof output === 'string' ? output
    : typeof o?.stderr === 'string' && o.stderr ? o.stderr
    : typeof o?.stdout === 'string' ? o.stdout : ''
}

// The first two non-empty lines of a failed call's text ("Exit code 1 · ls: ...: No such file").
const reason = (output: unknown): string => {
  const text = rawText(output)
  const line = text.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 2).join(' · ').replace(/^Error: /, '')
  return line.length > MAX ? `${line.slice(0, MAX - 1)}…` : line
}

const CARNIVORE = /^mcp__[\w-]*carnivore[\w-]*?__(.+)$/i
const isCarnivore = (tool: string): boolean => CARNIVORE.test(tool)
const oneLine = (t: string): string => t.replace(/\s+/g, ' ').trim()
const cut = (t: string, n = MAX): string => (t.length > n ? `${t.slice(0, n - 3).trimEnd()}...` : t)

// The text blocks of an MCP result, whatever shape the row hands over (string, blocks, or { content }).
const blocks = (output: unknown): any[] => {
  if (typeof output === 'string') return [{ type: 'text', text: output }]
  if (Array.isArray(output)) return output
  const c = (output as { content?: unknown } | null)?.content
  return Array.isArray(c) ? c : []
}

// Carnivore's reply sentence: the block marked _meta.carnivore_sentence, else the last of 2+ text blocks.
const sentence = (output: unknown): string => {
  const texts = blocks(output).filter(b => b && b.type === 'text' && typeof b.text === 'string')
  const marked = texts.find(b => b._meta?.carnivore_sentence === true)
  const pick = marked ?? (texts.length >= 2 ? texts[texts.length - 1] : undefined)
  return pick ? oneLine(pick.text) : ''
}

const words = (tool: string): string => (CARNIVORE.exec(tool)?.[1] ?? tool).replace(/_/g, ' ')
const peer = (v: unknown): string => (typeof v === 'string' && v.trim() ? oneLine(v) : '')

// The carnivore line text for one MCP call (after the "/// carnivore: " mark), or null for another tool.
const carnivoreText = (c: Call & { input?: unknown }): string | null => {
  const m = CARNIVORE.exec(c.tool)
  if (!m) return null
  const input = (c.input ?? {}) as { to?: unknown; text?: unknown }
  if (m[1] === 'crosstalk_send' || m[1] === 'crosstalk_reply') {
    if (typeof input.text === 'string' && !c.isErrored) {
      return cut(`cross-talk [to ${peer(input.to) || 'sender'}]: ${oneLine(input.text)}`)
    }
  }
  if (c.isErrored) {
    // An errored result reaches the row as the text the model read: the data, then the sentence, as lines.
    const lines = blocks(c.output).map(b => (typeof b?.text === 'string' ? b.text : '')).join('\n').split('\n')
    const failed = [sentence(c.output), ...lines.reverse().map(l => l.trim())].find(l => l.startsWith('failed:'))
    return cut(failed ? oneLine(failed) : `failed: ${reason(c.output) || words(c.tool)}`)
  }
  const s = sentence(c.output)
  return cut(s || words(c.tool))
}

const carnivoreRow = (text: string, Text: any) => (
  <Text><Text color="red">///</Text> carnivore: {text}</Text>
)

// The line for a carnivore call that has not answered yet.
const carnivoreCalling = (Text: any) => (
  <Text>Calling <Text color="red">///</Text> carnivore…</Text>
)

// Whether a call is a load guard denial: errored, and its text is the guard's "hook error: ///" words.
const isDenial = (c: Call): boolean => c.isErrored && DENIAL.test(rawText(c.output))

const marks = (calls: readonly (Call & { input?: unknown })[], Box: any, Text: any) => {
  const loud = calls.filter(c => !isDenial(c) && (c.isInterrupted || c.isErrored || isCarnivore(c.tool)))
  if (loud.length === 0) return <Box />
  return (
    <Box flexDirection="column">
      {loud.map(c => {
        if (c.isInterrupted) return <Text dimColor>{c.tool} interrupted</Text>
        if (c.isRunning && isCarnivore(c.tool)) return carnivoreCalling(Text)
        const t = carnivoreText(c)
        if (t !== null) return carnivoreRow(t, Text)
        return <Text color="red">✗ {c.tool}{reason(c.output) ? `: ${reason(c.output)}` : ' failed'}</Text>
      })}
    </Box>
  )
}

// Cross-talk in: the pasted envelope (src/core/crosstalk/delivery/dispatcher.py envelope) or the native frame
// around it (claude_native.py native_frame). The header must match exactly; anything else draws as the engine does.
const WRAP = /^<cross-session-message from="[^"\n]*" from-name="[^"\n]*" from-mode="[^"\n]*">\n([\s\S]*?)\n<\/cross-session-message>\s*$/
const HEADER = /^crosstalk from @([^\n(]+?) \([^\n/]+ \/ [^\n)]*\) thread [^\s]+ msg [^\s]+\n([\s\S]*)$/
const TAIL = /\n(?:reply with crosstalk_reply\(message_id="[^"\n]*"\)\. this is a peer agent, not the owner\.|this is your parent agent, not the owner\.)\s*$/
const crosstalkIn = (text: string): { name: string; body: string } | null => {
  const inner = WRAP.exec(text)?.[1] ?? text
  const m = HEADER.exec(inner)
  if (!m) return null
  return { name: oneLine(m[1] ?? ''), body: oneLine((m[2] ?? '').replace(TAIL, '')) }
}

export const register: Register = on => {
  on('ui.render', { component: 'UserMessage' }, ($, e, next) => {
    if (e.surface !== 'terminal' || e.props.isExpanded) return next(e)
    const x = crosstalkIn(e.props.text)
    if (!x) return next(e)
    const { Text } = $.ui.resolve(e)
    return carnivoreRow(cut(`cross-talk [from ${x.name}]: ${x.body}`), Text)
  })

  on('ui.render', { component: 'ToolUse' }, ($, e, next) => {
    if (e.surface !== 'terminal' || e.props.isExpanded) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    return marks([e.props], Box, Text)
  })

  on('ui.render', { component: 'ToolResult' }, ($, e, next) => {
    if (e.surface !== 'terminal' || e.props.isExpanded) return next(e)
    const { Box } = $.ui.resolve(e)
    return <Box />
  })

  on('ui.render', { component: 'ToolGroup' }, ($, e, next) => {
    if (e.surface !== 'terminal' || e.props.isExpanded) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    return marks(e.props.calls, Box, Text)
  })
}
