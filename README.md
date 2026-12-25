<p align="center"><img src="assets/readme/hero.svg" alt="Bloodcast: a thrown drop of blood flies in and the name follows. Raycast in pure Blood." width="1000"></p>

<p align="center">
  <img alt="Made with Blood" src="https://img.shields.io/badge/100%25-Blood-c4122f?style=flat&amp;labelColor=0b0b0c">
  <img alt="Runs on Hyprland" src="https://img.shields.io/badge/runs_on-Hyprland-c4122f?style=flat&amp;labelColor=0b0b0c">
  <a href="LICENSE"><img alt="License: GPL-3.0-only" src="https://img.shields.io/badge/license-GPL--3.0--only-f5f2f2?style=flat&amp;labelColor=0b0b0c"></a>
</p>

**Raycast in pure [Blood](https://github.com/anomalyco/blood)**, for Hyprland: apps, clipboard history, snippets, windows, processes and tray menus from one search bar, with the same look and keys, in one 3 MB program. Think Piercing Blood: compress, aim, release.

<p align="center"><img src="assets/readme/numbers.svg" alt="26 times less memory than Raycast, 190 times smaller than Raycast, 10 times less memory than Vicinae, no processor time while hidden" width="900"></p>

<p align="center"><img src="assets/readme/root.webp" alt="The main screen with favourites and applications" width="900"></p>

## What it does

| Clipboard history | Snippets |
| --- | --- |
| <img src="assets/readme/clips.webp" alt="Clipboard history with a picture preview"> | <img src="assets/readme/snippets.webp" alt="Snippets with placeholders"> |
| Text, links, colours, files and pictures. Nothing copied from a password manager that says so. | Dates, arguments, the cursor's place and more. A Raycast export imports as it is. |

| Processes | Tray menus |
| --- | --- |
| <img src="assets/readme/procs.webp" alt="Running programs with processor and memory use"> | <img src="assets/readme/tray.webp" alt="The tray menu of a music player"> |
| Quit, restart or force quit by name, number or `:3000`. | Every tray menu, searchable, grouped under its app. |

Also VS Code projects, window switching, a calculator with units, system commands and an Actions panel on `Ctrl K`.

## The numbers

<p align="center"><img src="assets/readme/memory.svg" alt="Memory while waiting: Bloodcast 17.5 MB, Ulauncher 60 MB, Vicinae 173 MB, Raycast 462 MB" width="900"></p>

<p align="center"><img src="assets/readme/disk.svg" alt="Size on disk: Bloodcast 2.9 MB, Vicinae 303 MB, Raycast 562 MB" width="900"></p>

| | Bloodcast | Ulauncher | Vicinae | Raycast |
| --- | --- | --- | --- | --- |
| Memory | **17.5 MB** | 60 MB | 173 MB | 462 MB |
| Compared | **1×** | 3× | 10× | 26× |
| Size on disk | **2.9 MB** | needs GTK and WebKit | 303 MB | 562 MB |
| Processes | **1** | 4 | 4 | 10 |
| Processor time, start and first opening | **30 ms** | 310 ms | 730 ms | not measured |
| Made with | Blood | Python, GTK | C++, Qt | WebView2, Node |

A clean build takes under 15 seconds and a one line change about one. The only library it loads is libc. With 10,000 entries in the clipboard history it needs 28 MB, and searching them costs about 5 ms a letter.

<details>
<summary>How this was measured, and who is just as light</summary>

On 25 December 2026. Bloodcast, Ulauncher 5.16.3 and Vicinae ran in the same empty Wayland session on Linux; memory is the proportional share (PSS) of all their processes. Bloodcast and Vicinae had been opened and closed once. Ulauncher was measured after starting only, on its first-run screen. Raycast 2.18 has no Linux version, so it was measured on a Windows 11 ARM laptop as private memory, which leaves shared memory out and so flatters it.

rofi (18 MB), fuzzel (14 MB) and wofi (34 MB) are about as light. They run only while open, so they keep no clipboard history, and those numbers are taken while open.

</details>

## Install

You need Hyprland, Blood 0.0.23 and Clang.

```sh
blood pkg fetch
BLOOD_CC=clang blood build bloodcast.main --release -o ~/.local/bin/bloodcast
```

Start `bloodcast` with your session, then bind a key to each page you want:

```sh
bloodcast toggle              # everything
bloodcast toggle clipboard    # or projects, snippets, windows, processes, tray
```

## Make it yours

There is no extension store. Point your coding agent at [`skills/bloodcast/SKILL.md`](skills/bloodcast/SKILL.md) and say what you want: a new source is one file. Snippets and settings are plain JSON that you or your agent can edit.

## Not there yet

Emoji, quicklinks, file search, aliases, expanding snippets while you type, and Windows. The [plan](plan/launcher/plan.md) has the order.

[Contributing](.github/CONTRIBUTING.md) · [Security](.github/SECURITY.md) · [Code of conduct](.github/CODE_OF_CONDUCT.md)

[GPL-3.0-only](LICENSE). Not affiliated with Raycast.
