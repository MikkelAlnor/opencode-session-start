import { existsSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"

export const WORK_ROOT = "/work"

// setup.sh copies this file from /work/opencode, like the rest of the tree.
export const CUSTOM_PROMPT = join(
  process.env.XDG_CONFIG_HOME ?? join(homedir(), ".config"),
  "opencode",
  "session-start.prompt.txt",
)

const WORK_PROMPT = new URL("./session-start.txt", import.meta.url)
const GENERIC_PROMPT = new URL("./session-start.generic.txt", import.meta.url)

/** True for /work and its children, false for /workshop and other prefixes. */
export function isWorkDirectory(directory) {
  return directory === WORK_ROOT || directory.startsWith(WORK_ROOT + "/")
}

/** Pick the prompt file. A custom prompt wins, then the /work prompt, then the generic one. */
export function pickPromptFile(directory) {
  if (existsSync(CUSTOM_PROMPT)) return CUSTOM_PROMPT
  return isWorkDirectory(directory) && existsSync(WORK_ROOT) ? WORK_PROMPT : GENERIC_PROMPT
}
