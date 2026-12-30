---
name: bloodcast
description: Set up, extend, customise, build or fork the Bloodcast launcher from its own source. Use when someone wants Bloodcast installed, suggestions for it, a new kind of result, a new command, a changed look or shortcut, or a personal version of Bloodcast.
---

# Bloodcast

Bloodcast has no extension store and no plug-in runtime. To change it, change its source and build it again. A full build takes seconds.

- **Asked to set it up:** follow [`setup.md`](setup.md).
- **Asked what it could do for someone:** pick from [`ideas.md`](ideas.md).
- **Asked to change it:** read on.

## Build and run

Blood 0.0.23 is required, plus Clang.

```sh
export PATH="$HOME/.blood/bin:$PATH" BLOOD_CC=clang
blood pkg fetch   # once
blood check src && blood test
blood build bloodcast.main --release -o out/bloodcast
out/bloodcast quit; out/bloodcast show
```

A newer Blood on the machine refuses this older pin: set `BLOOD_TOOLCHAIN=0.0.23`. If `~/.cache/blood` is a link, Blood ignores it and then misses its packages: set `BLOOD_CACHE_DIR` to the folder it points to.

`show` keeps running, so start it detached. Read `blood guide language` and `blood guide traps` before writing Blood; do not guess its syntax.

## Where things are

| Folder | Holds |
|---|---|
| `src/sources/` | What can be found: one file for each source |
| `src/launcher/` | Search, ranking, selection and keys, without drawing or system access |
| `src/snippets/` | The snippet file, its placeholders, spotting a keyword while it is typed (`typing.blood`), and saving the selection (`saving.blood`) with its short note (`pill.blood`) |
| `src/clips/` | The clipboard history |
| `src/arrange/` | Window layouts: the places (`places.blood`) and moving windows on Hyprland |
| `src/files/` | File search: which folders (`folders.blood`), reading them beside the drawing (`reader.blood`), the packed names (`index.blood`) and finding among them (`search.blood`) |
| `src/notes/` | The notes window, a program of its own: files (`library.blood`), Markdown (`markdown.blood`), where letters stand (`layout.blood`), the window and its lists |
| `src/omarchy/` | The Omarchy menu, read from its own file |
| `src/updates/` | Updates: the script that asks every place (`check.blood`), the one that installs and how its log is read (`run.blood`), and the files between them and us (`keeper.blood`). The page is `src/launcher/update_page.blood`, the island in the footer `src/draw/island.blood` |
| `src/settings/` | The settings file |
| `src/edit/` | Text being edited |
| `src/draw/` | Sizes and what lies where (`view.blood`), painting and colours (`panel.blood`), the Actions panel (`menu.blood`), forms, details and questions (`form.blood`), our line icons (`glyphs.blood`, shapes in `shapes.blood`), text |
| `src/draw/pictures.blood` | Pictures, made small beside the drawing |
| `src/draw/moves.blood`, `pixels.blood`, `tints.blood` | Animation, fast pixel work and the colours of our icons |
| `src/themes/`, `src/emoji/`, `src/quicklinks/` | The themes, the emoji and the quicklink file |
| `src/wayland/` | The window, the keyboard, the Wayland protocol, and hearing keys typed elsewhere (`listening.blood`) |
| `src/x11/` | The same through X11, for GNOME and others without Wayland's layer shell |
| `src/win32/` | The same for Windows, and its programs, windows and ports |
| `src/mac/` | The same for macOS |
| `site/` | The web page |
| `src/sys/` | The control socket, Hyprland, D-Bus, and the only file that calls C |
| `src/main.blood` | The command line and the event loop |

## Add a source

1. Create `src/sources/<name>.blood` with a function that returns `Vec<Item>`. `projects.blood` is a good example.
2. Add one line for it to `all` in `src/sources/item.blood`.

`id` must stay the same between runs, because use is counted by it. `run` is the program and its arguments, one word each; it is never passed through a shell. Sources are read again every time the panel opens, so keep them to a few milliseconds.

## Add an action

1. Add it to `actions_for` in `src/launcher/actions.blood`. The words in `keys` are both the key caps and the shortcut.
2. Carry it out in `App.carry` in `src/main.blood`, and call `tell` if the person should see that it worked.

## The person's own data

On Windows these are in `%APPDATA%\bloodcast` and `%LOCALAPPDATA%\bloodcast`.

| File | Holds |
|---|---|
| `~/.config/bloodcast/snippets.json` | Snippets, see below |
| `~/.config/bloodcast/settings.json` | Settings, see below |
| `~/.config/bloodcast/favorites` | Item ids, one a line, in order |
| `~/.local/state/bloodcast/usage` | Times opened, last time, id |
| `~/.local/state/bloodcast/picks` | What was chosen for which words |
| `~/.local/state/bloodcast/updates/`, `update-run/` | What has a newer version, and the plan and log of the last update |
| `~/.local/share/bloodcast/notes/` | One Markdown file for each note. Write one here and it is a note; an open window shows a change by itself. Private like the clipboard |
| `~/.local/share/bloodcast/clipboard/` | The clipboard history. It is private: do not read or print it unless asked |

`plan/launcher/raycast.md` has the sizes, colours and keys to follow.

## Change settings

`~/.config/bloodcast/settings.json` is read on every opening. Leave out what should stay as it is:

```json
{ "clipboard": { "keep_days": 90, "skip_apps": ["KeePassXC"] }, "commands": { "suspend": "my-suspend" } }
```

- `clipboard`: `record`, `keep_days` (0 keeps all), `most_megabytes`, `pictures`, `skip_passwords`, `skip_apps`, `paste` (Enter pastes instead of copying), `erase_on_start`, `keep_after_close`.
- `commands` replaces what `lock`, `suspend`, `logout`, `reboot` and `shutdown` run.
- `search_folders`: folders that file search looks in besides Downloads, Desktop, Documents, Pictures, Videos and Music, such as `["~/Work"]`.
- `search_seconds`: how long a closed search is kept.
- `theme` is a theme's name; `material` is `solid`, `glass`, `acrylic` or `mica`; `icons` is `themed` or `own`. Empty picks Convergence, with glass and themed icons on Omarchy. The theme `Omarchy` follows the desktop.
- `aliases` and `hotkeys` by item id, such as `{"processes": "ps"}` and `{"processes": "Super Shift K"}`; `hidden` is a list of ids.
- `expand_snippets` replaces a snippet's keyword with its text wherever it is typed. It is off at first, see below.
- `web` is the address of the web search, with `{query}`. `animations` turns movement off.
- `show_ports`, `show_snippets`, `show_projects`, `show_omarchy`: what the main search holds besides apps and commands.

Quicklinks are in `quicklinks.json` beside it: `[{ "name": "Search GitHub", "link": "https://github.com/search?q={argument name=\"query\"}" }]`, with an optional `openWith`.

## Bind keys

`bloodcast toggle` opens the launcher; add `clipboard`, `projects`, `snippets`, `windows`, `layouts`, `killer`, `ports`, `tray`, `files`, `emoji`, `quicklinks`, `themes`, `omarchy`, `updater` or `settings` for one page. `bloodcast notes` opens and closes the notes window; add `new`, `daily` or a note's file name without `.md`. `bloodcast run snippet-save` saves the text selected in any program as a snippet. `bloodcast run layout:left-half` moves the window in use; the ids are in `src/arrange/places.blood`. Run `bloodcast` as a user service so that the clipboard history is always recorded, and stop other clipboard managers.

## Write or port snippets

Edit `~/.config/bloodcast/snippets.json`; the launcher reads it on every opening, so nothing needs a restart. It is a JSON array, the same as a Raycast export:

```json
[{ "name": "Reply", "text": "Hi {argument name=\"who\" default=\"there\"},\n\n{cursor}", "keyword": "!re", "tags": ["mail"] }]
```

- Snippets with the same `group`, such as `"group": "Email"`, are one entry in the list that unfolds. A search goes straight to what is inside.
- Only `name` and `text` are required. Keep fields you do not know, keywords unique, and the file valid: the launcher refuses to save over a file it cannot read.
- Placeholders: `{clipboard}`, `{selection}`, `{cursor}`, `{date}`, `{time}`, `{datetime}`, `{day}`, `{uuid}`, `{argument name="" default="" options="a,b"}`, `{snippet name=""}`.
- Dates take `offset="+3h -1d"` (`m`, `h`, `d`, `M` months, `y`) and `format="yyyy-MM-dd"`.
- Changes follow a bar: `{clipboard | trim | uppercase}`. There are `uppercase`, `lowercase`, `trim`, `percent-encode` and `json-stringify`.
- With `expand_snippets` on, typing a keyword anywhere replaces it. One with a sign in it, such as `!re`, counts at once; a plain word counts when a space or sign follows. Neither counts inside a word.
- That works on Linux through Wayland, and the person has to be in the group `input`, which lets every program of theirs read the keyboard. Say so and let them decide. Turn off the same feature in other programs first, or the text comes twice.
- To port from another program, convert its export to this shape and rewrite its placeholders. Show the person what could not be converted.

A new placeholder goes into `answer` and `NAMES` in `src/snippets/placeholders.blood`.

## Rules

- Blood only: no C files, no C libraries, no `std.Unsafe`. Pure Blood packages are fine.
- Treat every file you read as damaged: answer with nothing rather than trap.
- Test what is easy to break, and leave out tests that repeat the code.
- Try window changes in an isolated compositor, never on someone's live desktop without asking.
- Follow Raycast's layout and shortcuts. Do not copy code from other launchers.
- Keep the licence, GPL-3.0-only, when you publish a fork.
