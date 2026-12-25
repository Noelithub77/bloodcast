<img src="assets/icon.svg" width="64" height="64" alt="">

# Bloodcast

A keyboard launcher for Hyprland, written entirely in [Blood](https://github.com/anomalyco/blood).

It finds applications and recent VS Code projects, puts your favourites and what you use most first, and lists what you can do with each one under Ctrl+K. Think Piercing Blood, aimed at your apps. It is early: snippets, clipboard history and settings are still to come.

## Build

You need Blood 0.0.23 and Clang.

```sh
BLOOD_CC=clang blood build bloodcast.main --release -o out/bloodcast
out/bloodcast toggle
```

`toggle` opens and closes it, so bind that to a key. Escape or a click outside also closes it.

## Make it yours

There is no extension store. Point your coding agent at [`skills/bloodcast/SKILL.md`](skills/bloodcast/SKILL.md) and ask for what you want.

GPL-3.0-only.
