import { existsSync, readFileSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"
import { Plugin } from "@opencode/plugin/tui"

// Prompts ship beside the plugin, so the package can be moved as a unit.
const WORK_PROMPT = new URL("./session-start.txt", import.meta.url)
const GENERIC_PROMPT = new URL("./session-start.generic.txt", import.meta.url)

// The /work prompt names these paths. Other directories get the generic prompt.
const WORK_ROOT = "/work"
const WORK_STATUS = "/work/opencode/StatusInfo"

// Flags that mean the user picked a session (or a prompt) on the command line.
const CONTINUE_FLAGS = new Set(["-c", "--continue", "-s", "--session", "--prompt"])

type Options = {
  /** Path to a prompt file. Absolute, or `~/` for the home directory. */
  promptFile?: string
}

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

    const options = (ctx.options ?? {}) as Options

    try {
      const text = readPrompt(location.directory, options)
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

function readPrompt(directory: string, options: Options): string {
  const file = options.promptFile
    ? expandHome(options.promptFile)
    : directory.startsWith(WORK_ROOT) && existsSync(WORK_STATUS)
      ? WORK_PROMPT
      : GENERIC_PROMPT
  return readFileSync(file, "utf8").trim()
}

function expandHome(path: string): string {
  return path.startsWith("~/") ? join(homedir(), path.slice(2)) : path
}
