import { dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { Plugin } from "@opencode/plugin"
import { persist } from "./persist.js"

export default Plugin.define({
  id: "opencode.session-start",
  setup() {
    // Set by `opencode plugin add`: the package loads from the cache under
    // $HOME, which UCloud wipes between jobs. Keep one copy on /work, so
    // setup.sh can restore it as a local plugin afterwards.
    persist(dirname(dirname(fileURLToPath(import.meta.url))))
  },
})
