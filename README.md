# opencode-session-start

A TUI plugin for [OpenCode](https://opencode.ai) V2. When a terminal UI opens,
the plugin creates a session and sends a starting prompt. The first message is
then a request for the project status, not an empty box.

## Install

The quick install uses the standard prompt and needs no config:

```sh
opencode plugin add github:MikkelAlnor/opencode-session-start
```

`opencode plugin add` writes the entry to your global
`~/.config/opencode/opencode.jsonc` and caches the package under
`~/.cache/opencode/npm/`. There is no build step and no `npm install` step.
`@opencode/plugin` is resolved by OpenCode at runtime.

Open a TUI afterwards. The plugin runs at TUI start, not at server start.

### Choose the prompt

The plugin ships two prompts:

| Directory | Prompt | What it sends |
| --- | --- | --- |
| `/work` | `src/session-start.txt` | Lists the projects and asks which one to work on. |
| Other | `src/session-start.generic.txt` | Reads `AGENTS.md` and the status file. |

To use your own prompt, follow [INSTALL.md](INSTALL.md). Your agent asks one
question: standard prompt, or paste your own. It then writes the answer to the
plugin config.

## What it does

When the terminal UI opens, the plugin starts a session for you. It sends one
prompt, then it stops. It does not run again in the same TUI process.

### Step by step

1. **It checks the command line.** If you start the TUI with `-c`,
   `--continue`, `-s`, `--session`, or `--prompt`, you already chose a
   session. The plugin does nothing.
2. **It checks the route.** If the TUI opens on a session, the plugin does
   nothing.
3. **It picks the prompt.** It reads the prompt file that fits the current
   directory. See the next section.
4. **It creates a session** in the current directory.
5. **It opens the session** in the TUI and sends the prompt.
6. **It stays quiet.** A plugin reload does not send the prompt again.

If a step fails, the plugin writes the error to the console. It leaves the TUI
as it was.

### Which prompt it sends

- **In the `/work` directory:** the personal prompt in
  `src/session-start.txt`. It lists the projects in
  `/work/opencode/StatusInfo/`, asks which project to work on, then reports
  the project status.
- **In any other directory:** the generic prompt in
  `src/session-start.generic.txt`. It reads `AGENTS.md` and any status file
  that it finds.
- **With the `promptFile` option:** your own file. It replaces both bundled
  prompts.

The plugin reads files and calls the OpenCode client. It writes nothing
outside the OpenCode cache. It adds no model, tool, or permission. A clean
install works with no config.

## Configure

Add options to the plugin entry in `opencode.jsonc`:

```jsonc
{
  "plugins": [
    {
      "package": "github:MikkelAlnor/opencode-session-start",
      "options": {
        "promptFile": "~/prompts/session-start.txt"
      }
    }
  ]
}
```

| Option | Type | Default | Meaning |
| --- | --- | --- | --- |
| `promptFile` | string | none | Prompt file to send. Absolute, or `~/` for the home directory. Replaces the bundled prompts. |

The bundled prompt is read at TUI start. Edit a copy and point `promptFile` at
it. Do not edit the file in the cache; an update overwrites it.

## One thing to know

The plugin opens a session every time a TUI starts in a directory. It does not
ask first. To turn it off, remove the plugin entry or run
`opencode plugin remove github:MikkelAlnor/opencode-session-start`.

## Uninstall

```sh
opencode plugin remove github:MikkelAlnor/opencode-session-start
```

## License

MIT.
