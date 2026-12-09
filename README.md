# opencode-session-start

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![OpenCode V2](https://img.shields.io/badge/opencode-v2-000000.svg)](https://opencode.ai)
[![No build step](https://img.shields.io/badge/build-none-brightgreen.svg)](#development)
[![Tests](https://img.shields.io/badge/tests-node%20test-brightgreen.svg)](#development)

**No more blank screen.** This OpenCode TUI plugin sends one prompt when the
TUI opens. The session starts with your project status, not with an empty
input box.

```
┌─ opencode ─────────────────────────────────────────────┐
│ Session start. Do this first:                          │
│ 1. List /work/opencode/StatusInfo/*/                   │
│ 2. Ask which project I want, with the question tool.   │
│ …                                                      │
│ 6. Wait. Do no other work until I choose.              │
└────────────────────────────────────────────────────────┘
```

## Quick start

**UCloud** — clone into the persistent tree, then run setup:

```sh
cd /work/opencode/plugins
git clone https://github.com/MikkelAlnor/opencode-session-start.git session-start
. /work/setup.sh
```

**Any other machine** — install the package:

```sh
opencode plugin add github:MikkelAlnor/opencode-session-start
```

Restart the TUI. The plugin runs at TUI start, not at server start.

> Use **one** route only. A local folder plus a `plugins` entry loads the
> plugin twice. See [INSTALL.md](INSTALL.md) for the agent-assisted install.

## Which prompt it sends

The plugin sends one of three prompts:

| Where you start | Prompt file | What it does |
| --- | --- | --- |
| `/work` | `src/session-start.txt` | Finds `StatusInfo`, lists the projects, and asks which one to work on. |
| Other folders | `src/session-start.generic.txt` | Reads `AGENTS.md` and the status file. |
| Custom file | `~/.config/opencode/session-start.prompt.txt` | Your own text. Replaces both prompts above. |

### Use your own prompt

```sh
# 1. Write the text (keep it in /work: $HOME is wiped between jobs)
$EDITOR /work/opencode/session-start.prompt.txt

# 2. Copy into place, then restart the TUI
. /work/setup.sh
```

## How it works

1. The TUI opens. The plugin waits for a directory.
2. It picks a prompt file: custom, then `/work`, then generic.
3. It creates one session and sends the prompt.
4. A memory flag stops a plugin reload from sending it twice.

No build step, no `npm install`. OpenCode provides `@opencode/plugin` at
runtime.

## When the plugin does nothing

That is on purpose. It stays quiet when:

- You start with `-c`, `--continue`, `-s`, `--session`, or `--prompt` — you
  already chose a session.
- The TUI opens on a session.
- The prompt was already sent in this TUI process.
- The prompt file is empty.

Errors go to the TUI console. The TUI keeps working.

## Check the install

```sh
opencode plugin list     # must show one session-start entry
```

Then start a new TUI. The first message must be the chosen prompt.

If nothing happens, look for a second copy: a folder in
`~/.config/opencode/plugins/` **and** an entry in `plugins` in
`opencode.jsonc`. Remove one.

## Development

```sh
node src/prompt-file.test.mjs   # the /work path rule
node src/persist.test.mjs      # the copy into /work/opencode
```

## License

MIT. See [LICENSE](LICENSE).
