# opencode-session-start

An OpenCode V2 TUI plugin. It fills the empty input box when a session
starts.

When the terminal UI opens, the plugin creates one session and sends one
prompt. The prompt asks for the project status. You then continue where you
stopped, not from a blank screen.

## Install

### On UCloud

The plugin is a folder in your persistent `/work/opencode` tree. `setup.sh`
copies that tree into `~/.config/opencode` at the start of every job. OpenCode
loads the plugin from there.

1. Clone the repository into the plugins folder:

   ```sh
   cd /work/opencode/plugins
   git clone https://github.com/MikkelAlnor/opencode-session-start.git session-start
   ```

2. Run the setup script:

   ```sh
   . /work/setup.sh
   ```

3. Restart the TUI.

You only clone once. Later jobs copy the folder automatically.

Do not run `opencode plugin add`. Do not add an entry to the `plugins` array in
`opencode.jsonc`. A copy in `plugins/` plus an entry gives `Duplicate plugin
ID`. After the clone, the plugin needs no network access and no config entry.

### Anywhere else

On a machine without the `/work` tree, install the package:

```sh
opencode plugin add github:MikkelAlnor/opencode-session-start
```

Then restart the TUI. The package goes to
`~/.cache/opencode/npm/`. To remove it, run
`opencode plugin remove github:MikkelAlnor/opencode-session-start`.

If `/work/opencode` exists, the plugin copies itself to
`/work/opencode/plugins/session-start` on the first load. Later jobs then run
that local copy, and `$HOME` can be wiped. The copy is made once. It does not
follow package updates; reinstall the folder to update it.

Do not run both installs at the same time in one job. Pick one.

## Which prompt it sends

The plugin sends one of three prompts:

| Where you start | Prompt | What it asks |
| --- | --- | --- |
| `/work` | `src/session-start.txt` | Finds `/work/opencode/StatusInfo` or lists the folders in `/work`, then asks which project to work on. |
| Other folders | `src/session-start.generic.txt` | Reads `AGENTS.md` and the status file. |
| Custom file | `~/.config/opencode/session-start.prompt.txt` | Your own text. It replaces both prompts above. |

### Use your own prompt

1. Write the text to `/work/opencode/session-start.prompt.txt`.
2. Run `. /work/setup.sh`.
3. Restart the TUI.

Keep the file in `/work`. `$HOME` is wiped between jobs, so a file in
`~/.config/opencode` is lost.

An agent can do these steps for you. See [INSTALL.md](INSTALL.md).

## When the plugin does nothing

The plugin stays quiet in four cases:

- You start the TUI with `-c`, `--continue`, `-s`, `--session`, or `--prompt`.
  You already chose a session.
- The TUI opens on a session.
- The plugin already sent the prompt in this TUI process.
- The prompt file is empty.

If a step fails, the plugin writes the error to the TUI console. The TUI keeps
working.

## Check the install

1. Run `opencode plugin list`. It must show one `session-start` entry. On
   UCloud the source is `local`; for the package install it is the package
   name.
2. Start a new TUI. The first message must be the chosen prompt.

If the plugin is not active, read the error in the TUI console. Look for a
second copy: one in `~/.config/opencode/plugins/` and one in `plugins` in
`opencode.jsonc`.

## Uninstall

1. Remove `/work/opencode/plugins/session-start`.
2. Remove `/work/opencode/session-start.prompt.txt` if you made one.
3. Run `. /work/setup.sh` and restart the TUI.

## Development

The tests check the `/work` path rule and the copy into `/work/opencode`:

```sh
node src/prompt-file.test.mjs
node src/persist.test.mjs
```

The plugin uses `@opencode/plugin`, which OpenCode provides at runtime. There
is no build step and no `npm install`.

## License

MIT.
