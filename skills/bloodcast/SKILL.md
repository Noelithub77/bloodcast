---
name: bloodcast
description: Extend, customise, build or fork the Bloodcast launcher from its own source. Use when someone wants a new kind of result, a new command, a changed look or shortcut, or a personal version of Bloodcast.
---

# Bloodcast

Bloodcast has no extension store and no plug-in runtime. To change it, change its source and build it again. A full build takes seconds.

## Build and run

Blood 0.0.23 is required, plus Clang.

```sh
export PATH="$HOME/.blood/bin:$PATH" BLOOD_CC=clang
blood check src && blood test
blood build bloodcast.main --release -o out/bloodcast
out/bloodcast quit; out/bloodcast show
```

`show` keeps running, so start it detached. Read `blood guide language` and `blood guide traps` before writing Blood; do not guess its syntax.

## Where things are

| Folder | Holds |
|---|---|
| `src/sources/` | What can be found: one file for each source |
| `src/launcher/` | Search, ranking, selection and keys, without drawing or system access |
| `src/edit/` | One line of text being edited |
| `src/draw/` | Sizes and what lies where (`view.blood`), painting and colours (`panel.blood`), the Actions panel (`menu.blood`), our line icons (`glyphs.blood`), text |
| `src/wayland/` | The window, the keyboard and the Wayland protocol |
| `src/sys/` | The control socket, and the only file that calls C |
| `src/main.blood` | The command line and the event loop |

## Add a source

1. Create `src/sources/<name>.blood` with a function that returns `Vec<Item>`. `projects.blood` is a good example.
2. Add one line for it to `all` in `src/sources/item.blood`.

`id` must stay the same between runs, because use is counted by it. `run` is the program and its arguments, one word each; it is never passed through a shell. Sources are read again every time the panel opens, so keep them to a few milliseconds.

## Add an action

1. Add it to `actions_for` in `src/launcher/actions.blood`. The words in `keys` are both the key caps and the shortcut.
2. Carry it out in `App.carry` in `src/main.blood`, and call `tell` if the person should see that it worked.

## The person's own data

| File | Holds |
|---|---|
| `~/.config/bloodcast/favorites` | Item ids, one a line, in order |
| `~/.local/state/bloodcast/usage` | Times opened, last time, id |

`plan/launcher/raycast.md` has the sizes, colours and keys to follow.

## Rules

- Blood only: no C files, no C libraries, no `std.Unsafe`. Pure Blood packages are fine.
- Treat every file you read as damaged: answer with nothing rather than trap.
- Test what is easy to break, and leave out tests that repeat the code.
- Try window changes in an isolated compositor, never on someone's live desktop without asking.
- Follow Raycast's layout and shortcuts. Do not copy code from other launchers.
- Keep the licence, GPL-3.0-only, when you publish a fork.
