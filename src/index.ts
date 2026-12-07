import { Plugin } from "@opencode/plugin"

// Server part. It exists so the package can be listed in opencode.json(c);
// the actual work happens in tui.ts, once per terminal UI start.
export default Plugin.define({
  id: "opencode.session-start",
  setup() {},
})
