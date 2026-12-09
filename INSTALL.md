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

## 2. Put the plugin in place

There are two ways. Use one of them, not both. If you use both, the plugin
loads two times and can send the prompt two times.

**Way A — local folder (default on UCloud).** The plugin must be at
`/work/opencode/plugins/session-start`. If the folder is missing, clone it:

```sh
cd /work/opencode/plugins
git clone https://github.com/MikkelAlnor/opencode-session-start.git session-start
```

`setup.sh` copies the folder to `~/.config/opencode/plugins/`. Do not add the
plugin to the `plugins` array.

**Way B — package.** Run:

```sh
opencode plugin add github:MikkelAlnor/opencode-session-start
```

The command adds the name to the `plugins` array in
`~/.config/opencode/opencode.jsonc`. `$HOME` is wiped between jobs. Copy the
entry to `/work/opencode/opencode.jsonc`, so the next job keeps it. Then
delete `/work/opencode/plugins/session-start` if the folder exists.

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

1. Run `. /work/setup.sh`, then check the install:
   - Way A: `~/.config/opencode/plugins/session-start/src/tui.ts` exists.
   - Way B: `/work/opencode/opencode.jsonc` lists
     `github:MikkelAlnor/opencode-session-start` in `plugins`.
2. Run `opencode plugin list`. It must show one `session-start` entry.
3. Start a new TUI. The first message must be the chosen prompt.

If the plugin is not active, read the error in the TUI console. Check for a
second copy: a local folder plus a `plugins` entry.
