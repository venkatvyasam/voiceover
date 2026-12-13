import type { Register } from 'claude-code'

// Space in an empty prompt box pauses the reply being read aloud, or resumes it.
// Anywhere else, or when nothing is playing, space types a space as usual.
export const register: Register = on => {
  on('prompt.edit', async ($, e, next) => {
    if (e.text !== '' || e.inputText !== ' ') return next(e)

    const ran = await $.process
      .run(['bash', `${$.plugin.root}/run`, 'voice.py', 'toggle'], { timeoutMs: 5000 })
      .catch(() => undefined)
    const did = ran?.stdout.trim()
    if (did !== 'paused' && did !== 'resumed') return next(e)

    $.ui.toast(did === 'paused' ? 'Voice paused. Space to resume.' : 'Voice resumed.')
    return { text: e.text, cursor: e.cursor }
  })
}
