# Install with an agent

These steps are for an OpenCode agent. The user asked you to install this
plugin. Follow the steps in order. Do not skip the question.

## 1. Ask which prompt to send

Use the question tool. Ask: **"Which start prompt should the plugin send?"**
Give these two options:

- **Standard (recommended)** — the bundled prompt. In `/work` it asks which
  project to work on. In other directories it reads `AGENTS.md` and the status
  file.
- **Custom** — the user pastes their own prompt text.

Wait for the answer. Do not install until the user chooses.

## 2. Install the plugin

Run:

```sh
opencode plugin add github:MikkelAlnor/opencode-session-start
```

This writes the plugin entry to `~/.config/opencode/opencode.jsonc` and caches
the package under `~/.cache/opencode/npm/`. There is no build step.

## 3. Save the answer

**Standard:** do nothing. The plugin uses the bundled prompt.

**Custom:**

1. Write the pasted text to
   `~/.config/opencode/session-start.prompt.txt`.
2. Point the plugin at that file. Add the `options` block to the plugin entry:

   ```jsonc
   {
     "plugins": [
       {
         "package": "github:MikkelAlnor/opencode-session-start",
         "options": {
           "promptFile": "~/.config/opencode/session-start.prompt.txt"
         }
       }
     ]
   }
   ```

Do not edit the prompt inside `~/.cache/opencode/npm/`. An update overwrites
that path.

## 4. Tell the user to restart the TUI

The plugin runs at TUI start, not at server start. A reload does not send the
prompt again in the same TUI process.

## Check the install

1. Open `/api/plugin`. It must show one entry with state `active`.
2. Start a new TUI. The first message must be the chosen prompt.

If the plugin is not active, read the error in the TUI console. Check that the
entry is not listed twice. Do not list both the package and a local clone of
the repository.
