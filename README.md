# opencode-session-start

A TUI plugin for [OpenCode](https://opencode.ai) V2. When a terminal UI opens,
the plugin creates a session and sends a starting prompt. The first message is
then a request for the project status, not an empty box.

## Install

```sh
opencode plugin add github:MikkelAlnor/opencode-session-start
```

Run it once. `opencode plugin add` writes the entry to your global
`~/.config/opencode/opencode.jsonc` and caches the package under
`~/.cache/opencode/npm/`. There is no build step and no `npm install` step.
`@opencode/plugin` is resolved by OpenCode at runtime.

Open a TUI afterwards. The plugin runs at TUI start, not at server start.

## What it does

1. Skips when the TUI continues an existing session (`-c`, `-s`, `--prompt`).
2. Skips when the current route is already a session.
3. Creates a session in the current directory.
4. Sends the prompt.
5. Stays quiet for the rest of the TUI process, including after a plugin reload.

It reads files and calls the OpenCode client. It writes nothing outside the
OpenCode cache, and it adds no model, tool, or permission.

The `/work` prompt in `src/session-start.txt` is a personal default. In any
other directory the plugin sends the generic prompt in
`src/session-start.generic.txt`, which reads `AGENTS.md` and any status file it
finds. A clean install works with no config.

## Configure

Add options to the plugin entry in `opencode.jsonc`:

```jsonc
{
  "plugins": [
    {
      "package": "github:MikkelAlnor/opencode-session-start",
      "options": {
        "promptFile": "~/prompts/session-start.txt",
        "skills": ["my-skill"]
      }
    }
  ]
}
```

| Option | Type | Default | Meaning |
| --- | --- | --- | --- |
| `promptFile` | string | none | Prompt file to send. Absolute, or `~/` for the home directory. Replaces the bundled prompts. |
| `skills` | string[] | `["asd-ste100"]` | Skills to attach to the prompt. A skill that is not installed is skipped. |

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
