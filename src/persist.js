import { cpSync, existsSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"

export const WORK_ROOT = "/work/opencode"
export const PLUGIN_NAME = "session-start"

/** Copy the loaded package into the persistent tree, once. */
export function persist(source, workRoot = WORK_ROOT) {
  try {
    const target = join(workRoot, "plugins", PLUGIN_NAME)
    if (!existsSync(workRoot)) return
    if (source.startsWith(workRoot + "/")) return
    if (existsSync(target)) return
    mkdirSync(dirname(target), { recursive: true })
    cpSync(source, target, { recursive: true })
  } catch (error) {
    console.error("session-start: could not copy the plugin to /work/opencode", error)
  }
}
