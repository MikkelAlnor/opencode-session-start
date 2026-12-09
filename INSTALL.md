# Install with an agent

These steps are for an OpenCode agent on UCloud. The user asked you to install
this plugin. Follow the steps in order. Do not skip the question.

## 1. Ask which prompt to send

Use the question tool. Ask: **"Which start prompt should the plugin send?"**
Give these two options:

- **Standard (recommended)** — the bundled prompts. In `/work` the plugin finds
  `StatusInfo` or lists the `/work` folders, then asks which project to work on.
  In other directories it reads `AGENTS.md` and the status file.
- **Custom** — the user pastes their own prompt text.

Wait for the answer. Do not continue until the user chooses.

## 2. Check that the plugin is in the persistent tree

The plugin must be at `/work/opencode/plugins/session-start`. If the folder is
missing, clone it:

```sh
cd /work/opencode/plugins
git clone https://github.com/MikkelAlnor/opencode-session-start.git session-start
```

Do not run `opencode plugin add`. Do not add an entry to the `plugins` array in
`opencode.jsonc`: the folder is copied to `~/.config/opencode/plugins/` and
loaded from there automatically.

## 3. Save the answer

**Standard:** do nothing. The plugin uses the bundled prompts.

**Custom:**

1. Write the pasted text to `/work/opencode/session-start.prompt.txt`.
2. Run `. /work/setup.sh` to copy the file to `~/.config/opencode/`.

Do not edit files in `~/.config/opencode/` by hand. `$HOME` is wiped between
jobs. Keep every change in `/work/opencode/`.

## 4. Tell the user to restart the TUI

The plugin runs at TUI start, not at server start. A reload does not send the
prompt again in the same TUI process.

## Check the install

1. Run `. /work/setup.sh`, then check that
   `~/.config/opencode/plugins/session-start/src/tui.ts` exists.
2. Run `opencode plugin list`. It must show one `session-start` entry.
3. Start a new TUI. The first message must be the chosen prompt.

If the plugin is not active, read the error in the TUI console. Check for a
second copy of the plugin in the `plugins` array of `opencode.jsonc`.
