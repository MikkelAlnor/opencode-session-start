import { cpSync, existsSync, mkdirSync } from "node:fs"
import { dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { Plugin } from "@opencode/plugin"

// Set by `opencode plugin add`: the package loads from the cache under $HOME,
// which UCloud wipes between jobs. Copy it once to the persistent tree, so
// setup.sh can restore it as a local plugin afterwards.
const PERSIST_ROOT = "/work/opencode/plugins/session-start"

export default Plugin.define({
  id: "opencode.session-start",
  setup() {
    persist()
  },
})

function persist() {
  try {
    const source = dirname(dirname(fileURLToPath(import.meta.url)))
    if (!existsSync("/work/opencode")) return
    if (source.startsWith("/work/opencode/")) return
    if (existsSync(PERSIST_ROOT)) return
    mkdirSync(dirname(PERSIST_ROOT), { recursive: true })
    cpSync(source, PERSIST_ROOT, { recursive: true })
  } catch (error) {
    console.error("session-start: could not copy the plugin to /work/opencode", error)
  }
}
