<p align="center"><img src="assets/readme/hero.svg" alt="Bloodcast: a thrown drop of blood flies in and the name follows. Raycast in pure Blood." width="1000"></p>

<p align="center">
  <img alt="Made with Blood" src="https://img.shields.io/badge/100%25-Blood-c4122f?style=flat&amp;labelColor=0b0b0c">
  <img alt="Runs on Linux, macOS and Windows" src="https://img.shields.io/badge/runs_on-Linux%2C_macOS_and_Windows-c4122f?style=flat&amp;labelColor=0b0b0c">
  <a href="LICENSE"><img alt="License: GPL-3.0-only" src="https://img.shields.io/badge/license-GPL--3.0--only-f5f2f2?style=flat&amp;labelColor=0b0b0c"></a>
</p>

**Raycast in pure [Blood](https://github.com/anomalyco/blood)**, for Linux, macOS and Windows, in one 4 MB program. Think Piercing Blood: compress, aim, release.

Paste this to your coding agent, or [get it yourself](#install):

```text
Set up Bloodcast from https://github.com/Noelithub77/bloodcast and read its skill.
```

<p align="center"><b><a href="https://bloodcast.allpyq.in/">Web page and downloads</a></b></p>

<p align="center"><img src="assets/readme/numbers.svg" alt="45 times less memory than Raycast, 125 times smaller than Raycast, 17 times less memory than Vicinae, no processor time while hidden" width="900"></p>

<p align="center"><img src="assets/readme/root.webp" alt="The main screen with favourites and applications" width="900"></p>

## The numbers

<p align="center"><img src="assets/readme/memory.svg" alt="Memory while waiting: Bloodcast 10 MB, Ulauncher 60 MB, Vicinae 173 MB, Raycast 462 MB" width="900"></p>

<p align="center"><img src="assets/readme/disk.svg" alt="Size on disk: Bloodcast 4.5 MB, Vicinae 303 MB, Raycast 562 MB" width="900"></p>

| | Bloodcast | Ulauncher | Vicinae | Raycast |
| --- | --- | --- | --- | --- |
| Memory while hidden | **10 MB** | 60 MB | 173 MB | 462 MB |
| Compared | **1×** | 6× | 17× | 45× |
| Size on disk | **4.5 MB** | needs GTK and WebKit | 303 MB | 562 MB |
| Processes | **1** | 4 | 4 | 10 |
| Clean build on GitHub | **about 40 s** | nothing to build | about 4½ minutes | closed source |
| Made with | Blood | Python, GTK | C++, Qt | WebView2, Node |

It starts in 6 to 16 ms and opens in 3 to 13 ms on a Linux desktop. After a change, a new build takes about a second. The only library it loads is libc.

On one Windows laptop, Bloodcast took 34 MB of private memory and Raycast 852 MB. Bloodcast had no data of its own there, and Raycast had its owner's.

<details>
<summary>How this was measured, and who is just as light</summary>

On 25 December 2026. Bloodcast, Ulauncher 5.16.3 and Vicinae ran in the same empty Wayland session on Linux; memory is the proportional share (PSS) of all their processes. Bloodcast and Vicinae had been opened and closed once; Bloodcast was measured again on 26 December, and takes about 27 MB while open. After opening every page, with a large Omarchy menu, it hides at 14 MB. On a Mac it takes 27 to 45 MB hidden. Ulauncher was measured after starting only, on its first-run screen. Raycast 2.18 has no Linux version, so it was measured on a Windows 11 ARM laptop as private memory, which leaves shared memory out and so flatters it.

Build times are from each project's own GitHub runs. Both start with nothing cached: Bloodcast's [44 seconds](https://github.com/Noelithub77/bloodcast/actions/runs/51847739396) on the standard machine, Vicinae's [276 seconds](https://github.com/vicinaehq/vicinae/actions/runs/49813904986/job/153478001745) for its 0.31.2 release on a 16-core one. With a compiler cache Vicinae takes 47 to 155. The Windows laptop is a Snapdragon X Plus, where Bloodcast ran through Windows' translation from x86-64. It opened there in 83 ms.

rofi (18 MB), fuzzel (14 MB) and wofi (34 MB) are about as light. They run only while open, so they keep no clipboard history, and those numbers are taken while open.

</details>

## What it does

| Clipboard history | Snippets |
| --- | --- |
| <img src="assets/readme/clips.webp" alt="Clipboard history with a picture preview"> | <img src="assets/readme/snippets.webp" alt="Snippets with placeholders"> |
| Text, links, colours, files and whole pictures. Nothing copied from a password manager that says so. | Dates, arguments, the cursor's place and more. A Raycast export imports as it is. |

| Notes | Emoji |
| --- | --- |
| <img src="assets/readme/notes.webp" alt="A floating note with tasks"> | <img src="assets/readme/emoji.webp" alt="The emoji grid"> |
| A small window that stays while you work. Each note is a Markdown file your agent can write too. | Found by name or meaning, in your skin tone. |

| Killer | Tray menus |
| --- | --- |
| <img src="assets/readme/procs.webp" alt="Running programs with processor and memory use"> | <img src="assets/readme/tray.webp" alt="The tray menu of a music player"> |
| See what takes processor, memory or disk, or holds a port, and end it. | Every tray menu, searchable, grouped under its app. |

| Themes | Settings |
| --- | --- |
| <img src="assets/readme/themes.webp" alt="The list of themes"> | <img src="assets/readme/settings.webp" alt="The settings page"> |
| Raycast's and our own, in solid, glass, acrylic or mica. On Omarchy it can follow your theme. | Every one by keyboard, and in a plain JSON file. |

Search forgives typos, knows what you use at which time of day, and finds a file in under a millisecond a letter. On Hyprland, windows go to halves, thirds and quarters, and a snippet's keyword turns into its text wherever you type it, if you switch that on. On Linux, one page shows what has a newer version in pacman, the AUR, Flatpak, mise and Gear Lever's AppImages, and updates one of them or everything without a terminal. Also quicklinks, VS Code projects, window switching, a calculator with units, system commands, aliases, hotkeys, an Actions panel on `Ctrl K`, and on Omarchy its whole menu. Everything moves at your screen's own rate.

## Install

| System | Download |
| --- | --- |
| Linux, x86-64 | [bloodcast-linux-x86_64.tar.gz](https://github.com/Noelithub77/bloodcast/releases/latest/download/bloodcast-linux-x86_64.tar.gz) |
| macOS, Apple silicon | [bloodcast-macos-arm64.tar.gz](https://github.com/Noelithub77/bloodcast/releases/latest/download/bloodcast-macos-arm64.tar.gz) |
| Windows, x86-64 and ARM | [bloodcast-windows-x86_64.zip](https://github.com/Noelithub77/bloodcast/releases/latest/download/bloodcast-windows-x86_64.zip) |

On Windows and macOS, start it and press `Alt Space`, which a Mac calls `Option Space`. On Linux, start `bloodcast` with your session and bind a key to `bloodcast toggle`. [`setup.md`](skills/bloodcast/setup.md) has every step, for you or your agent.

| Runs on | |
| --- | --- |
| Hyprland | Everything. Used every day |
| GNOME | Tried on GNOME 50. No window switching, layouts or notes, and glass does not blur |
| Other Linux desktops | Should work through Wayland's layer shell or X11. Not tried |
| Windows 11 | Tried on ARM. No tray menus, window layouts or notes. Not signed, so Windows may warn |
| macOS 15 and 26 | New, and tried only on GitHub's Macs. No tray menus, window layouts, notes, dead keys or input methods. Not signed, so macOS asks before it opens |

To build it yourself you need Blood 0.0.28 and Clang:

```sh
blood pkg fetch
BLOOD_CC=clang blood build bloodcast.main --release -o ~/.local/bin/bloodcast
```

## Make it yours

There is no extension store. Point your coding agent at [the skill](skills/bloodcast/SKILL.md) and say what you want, or ask it to pick from [the ideas](skills/bloodcast/ideas.md) for you. A new source is one file, and snippets, quicklinks and settings are plain JSON.

## Not there yet

Expanding snippets and window layouts outside Hyprland, joined scripts such as Arabic and Malayalam, and a signed Mac app. The [plan](plan/launcher/plan.md) has the order.

[Contributing](.github/CONTRIBUTING.md) · [Security](.github/SECURITY.md) · [Code of conduct](.github/CODE_OF_CONDUCT.md)

[GPL-3.0-only](LICENSE). Not affiliated with Raycast.
