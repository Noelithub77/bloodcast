# Launcher plan

A keyboard launcher for Hyprland, written in Blood, with Raycast's layout and behaviour.

## Decided

- **Logo:** blood thrown like a comet, in `assets/icon.svg`. The same shape is the `mark` glyph in the search bar.
- **Own code, GPL-3.0-only.** Do not copy code from other launchers. Third-party packages keep their own licence notices.
- **Full Raycast parity** in layout, behaviour and shortcuts, with our own name, mark and icons. Raycast is the design, so new screens follow it rather than a mockup round.
- **Blood 0.0.23, pinned.** Blood is pre-alpha and makes no compatibility promise.
- **All Blood, no unsafe code.** No C files, no C libraries beyond libc, no `std.Unsafe`. We read keyboard layouts and fonts ourselves, with every read bounds-checked.
- **No extension marketplace or runtime.** Anyone's agent extends or forks the source directly, guided by a skill in this repository.
- **Snippets are plain, portable data** that agents can write, import and convert, with all of Raycast's placeholders.
- **VS Code recent projects** are a source in the main search. Each source is one file under `src/sources/`, so adding one is a small, separate change.
- **Packages** may come from Blood's repository or other people, if they are pure Blood and not from a rival launcher. `svg` and `image` draw app icons.

## The one trusted file

Wayland hands over keyboard layouts and pictures as open files beside the bytes of a socket. `std` has no call for that, so `src/sys/descriptors.blood` declares four libc functions: `malloc`, `memcpy`, `sendmsg` and `recvmsg`. The compiler cannot check those four signatures. Everything else goes through `std.sys` services. Replace the file if `std` gains such a call.

## Limits of our own text drawing

- Arabic, Malayalam and other scripts that join or reorder letters come out unjoined. HarfBuzz solves this, at the cost of a C library.
- Fonts with PostScript outlines are skipped, which includes Noto CJK. Colour emoji are skipped too.
- SVG icons that use clipping, masks or filters draw without them: 5 of 96 on the computer this was tried on.

## Proposed, not confirmed

- Draw on the CPU into shared memory. Blood's `ui` package brings its own C host and needs a GPU library to start.
- Open the launcher with a Hyprland bind that runs `bloodcast toggle`. Blood's hotkey call does nothing on Linux.

## Order

1. Window, text, keyboard and `toggle`, sharp at 1.25x (done)
2. App search and launch, icons, VS Code recent projects (done)
3. Actions panel, favourites, fallback search, copy and paste (done)
4. Snippets: list, form, placeholders, pasting, import and export (done)
5. Clipboard history
6. Settings, aliases and hotkeys
7. Calculator, emoji, quicklinks and window switching
8. Snippet expansion while typing
9. Files, system commands, tray and media

## Snippets, still different from Raycast

- Arguments are asked for in a form, not beside the search text.
- `{calculator}` and `{browser-tab}` stay as written, `{clipboard offset=1}` is empty until there is a clipboard history, and dates ignore `locale`.
- No tag filter in the header; searching finds tags instead.
- `{selection}` is the highlighted text Wayland calls the primary selection. Some programs do not set it.

Pasting puts the text on the clipboard, presses Shift+Insert through a virtual keyboard, and puts the old text back after 0.7 seconds. A picture that was on the clipboard cannot be put back yet.

## Trap

Hyprland can release a shared-memory buffer straight after a commit, so the same buffer may be reused for the next frame. Send every frame whole, and never compare it with the contents of "the other" buffer.
