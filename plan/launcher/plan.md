# Launcher plan

A keyboard launcher for Hyprland, written in Blood, with Raycast's layout and behaviour.

## Decided

- **Own code, GPL-3.0-only.** Do not copy code from other launchers. Third-party packages keep their own licence notices.
- **Raycast layout.** Use our own name, mark and icons, not Raycast's.
- **Blood 0.0.23, pinned.** Blood is pre-alpha and makes no compatibility promise.

## Proposed, not confirmed

- Draw on the CPU into shared memory. Blood's `ui` package only scales by whole numbers on Wayland, and needs a GPU library to start.
- Open the launcher with a Hyprland bind that runs `bloodcast toggle`. Blood's hotkey call does nothing on Linux.

## Order

1. Window, text, keyboard and `toggle`, sharp at 1.25x
2. App search and launch
3. Actions panel, settings and shortcuts
4. Clipboard history, then pasting into the previous window
5. Window switching
6. Snippets, first picked from a list, then expanded while typing
7. Files, calculator, emoji, tray and media

## Trap

Hyprland can release a shared-memory buffer straight after a commit, so the same buffer may be reused for the next frame. Compare a new frame with the last one sent, never with the contents of "the other" buffer.
