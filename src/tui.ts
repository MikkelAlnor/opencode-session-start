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
  /** Skill ids to attach. Default: ["asd-ste100"]. Missing skills are skipped. */
  skills?: string[]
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
      const skills = await pickSkills(ctx, location, options)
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
        ...(skills.length > 0 ? { skills: skills.map((id) => ({ id: id as never })) } : {}),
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

type Context = Parameters<Parameters<typeof Plugin.define>[0]["setup"]>[0]

// A skill id that is not installed makes the prompt request fail, so keep only
// the ids this location knows about.
async function pickSkills(
  ctx: Context,
  location: Context["location"],
  options: Options,
): Promise<string[]> {
  const wanted = options.skills ?? ["asd-ste100"]
  try {
    await ctx.data.location.skill.sync(location)
    const installed = new Set<string>(
      (ctx.data.location.skill.list(location) ?? []).map((skill: any) => skill.id ?? skill.name),
    )
    return wanted.filter((id) => installed.has(id))
  } catch {
    return []
  }
}
