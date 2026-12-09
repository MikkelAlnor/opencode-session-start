import { readFileSync } from "node:fs"
import { Plugin } from "@opencode/plugin/tui"
import { pickPromptFile } from "./prompt-file.js"

// Flags that mean the user picked a session (or a prompt) on the command line.
const CONTINUE_FLAGS = new Set(["-c", "--continue", "-s", "--session", "--prompt"])

export default Plugin.define({
  id: "opencode.session-start.tui",
  async setup(ctx) {
    if (process.env.OPENCODE_SESSION_START_SENT) return
    if (process.argv.slice(1).some((arg) => CONTINUE_FLAGS.has(arg))) return

    // Memory storage survives a plugin reload, so a reload does not post twice.
    const [state, updateState] = ctx.storage.memory("session-start", {
      initial: { sent: false },
    })
    if (state.sent) return

    const location = ctx.location ?? ctx.data.location.default()
    if (!location?.directory) return
    if (ctx.ui.router.current()?.type === "session") return

    try {
      const text = readPrompt(location.directory)
      if (!text) return
      const session = await ctx.client.session.create({
        location: { directory: location.directory },
      })
      await updateState((draft) => {
        draft.sent = true
      })
      ctx.ui.router.navigate({ type: "session", sessionID: session.id })
      await ctx.client.session.prompt({
        sessionID: session.id,
        text,
      })
    } catch (error) {
      console.error("session-start: failed to send the session-start prompt", error)
    }
  },
})

function readPrompt(directory: string): string {
  return readFileSync(pickPromptFile(directory), "utf8").trim()
}
