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
- SVG icons that use masks or filters draw without them. Those that clip or hold a picture are replaced by a PNG from another theme where there is one.

## Proposed, not confirmed

- Draw on the CPU into shared memory. Blood's `ui` package brings its own C host and needs a GPU library to start.
- Open the launcher with a Hyprland bind that runs `bloodcast toggle`. Blood's hotkey call does nothing on Linux.

## Order

1. Window, text, keyboard and `toggle`, sharp at 1.25x (done)
2. App search and launch, icons, VS Code recent projects (done)
3. Actions panel, favourites, fallback search, copy and paste (done)
4. Snippets: list, form, placeholders, pasting, import and export (done)
5. Clipboard history with pictures, files, links and colours (done)
6. Window switching, system commands, calculator, processes and tray menus (done)
7. Settings (first page done), aliases and hotkeys
8. Emoji, quicklinks and file search
9. Snippet expansion while typing, media
10. Windows, see below

## Clipboard history

Bloodcast is the clipboard manager itself, so no watcher runs beside it. `clipboard/index` has one line of JSON for each copy; pictures and texts over 600 bytes are files of their own, named by their content, so copying something twice stores it once. Only the index is in memory. Copies marked as passwords are skipped.

## Tray and processes

- `src/sys/dbus.blood` speaks D-Bus itself. The tray is read after the first picture is on the screen, and shown from memory until then.
- A tray program that is an installed application is one entry with that application.
- Applications are ended together, but every script of an interpreter is an entry of its own. Quitting one Python server by its port must not end the others.

## Windows

Blood builds for Windows, but calls it experimental, and linking needs Microsoft's C++ libraries and SDK. Bloodcast would need its own layer for the window, keys, clipboard, hotkeys and application list; search, ranking, snippets, history, text and drawing are shared as they are.

## Snippets, still different from Raycast

- Arguments are asked for in a form, not beside the search text.
- `{calculator}` and `{browser-tab}` stay as written, and dates ignore `locale`.
- `{selection}` is the highlighted text Wayland calls the primary selection. Some programs do not set it.

Pasting puts the text on the clipboard, presses Shift+Insert through a virtual keyboard, and puts the old text back after 0.7 seconds.

## Trap

Hyprland can release a shared-memory buffer straight after a commit, so the same buffer may be reused for the next frame. Send every frame whole, and never compare it with the contents of "the other" buffer.
