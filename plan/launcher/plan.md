# Launcher plan

A keyboard launcher for Linux and Windows, written in Blood, with Raycast's layout and behaviour.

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

## The trusted files

Wayland hands over keyboard layouts and pictures as open files beside the bytes of a socket. `std` has no call for that, so `src/sys/descriptors.blood` declares five libc functions: `malloc`, `malloc_trim`, `memcpy`, `sendmsg` and `recvmsg`. The compiler cannot check those five signatures. Everything else goes through `std.sys` services. Replace the file if `std` gains such a call. `src/win32/api.blood` declares the Windows calls in the same way, and `src/mac/api.blood` those of macOS.

## Limits of our own text drawing

- Arabic, Malayalam and other scripts that join or reorder letters come out unjoined. HarfBuzz solves this, at the cost of a C library.
- Fonts with PostScript outlines are skipped, which includes Noto CJK.
- SVG icons that use masks or filters draw without them. Those that clip or hold a picture are replaced by a PNG from another theme where there is one.

## Order

Done: the window, apps, projects, Actions, snippets, clipboard history, windows, system commands, calculator, Killer, ports, tray, settings, aliases and hotkeys, emoji, quicklinks, file search, themes, animation, GNOME through X11, and Windows.

Next, none of it settled:

1. Snippet expansion while typing. It has to read the keyboard everywhere, so it would be off unless chosen.
2. macOS, before a release: signing, starting at login, and a try on a real Mac.
3. Joined scripts, window layouts, media.

## Clipboard history

Bloodcast is the clipboard manager itself, so no watcher runs beside it. `clipboard/index` has one line of JSON for each copy; pictures and texts over 600 bytes are files of their own, named by their content, so copying something twice stores it once. Only the index is in memory. Copies marked as passwords are skipped.

## Tray and processes

- `src/sys/dbus.blood` speaks D-Bus itself. The tray is read after the first picture is on the screen, and shown from memory until then.
- A tray program that is an installed application is one entry with that application.
- Applications are ended together, but every script of an interpreter is an entry of its own. Quitting one Python server by its port must not end the others.

## Systems

- **Wayland with layer shell** (`src/wayland`): paced by the compositor's frame callback.
- **X11** (`src/x11`): used when the layer shell is missing, as on GNOME. Pictures go through shared memory, because sending each one through the socket was too slow.
- **Windows** (`src/win32`): paced by `DwmFlush`. The icon Explorer gives is bigger than 32 pixels on a scaled screen.

- **macOS** (`src/mac`): on the `macos` branch, tried only on GitHub's runners.
  - The panel is a titled `NSPanel` that shows nothing of its frame. A window without one may not have the keyboard unless a class of our own says so, and adding methods to a class needs `std.Unsafe`.
  - It never becomes the program in use, so pasting goes to the right window by itself.
  - Paced by a `CADisplayLink` that calls an `NSInvocation`, which needs no class of ours either. Pictures go through an `IOSurface`; as images, one for a Retina screen took 15 ms to hand over instead of 3.
  - The clipboard announces nothing, so its counter is read twice a second.
  - Pasting needs the Accessibility permission. macOS ties it to the exact program, so an unsigned build has to be allowed again after each change.
  - Windows are listed by program, because their titles need the permission to record the screen.
  - Dead keys and input methods do not work, since they need a class of our own.

## Animation

`motion`, Blood's own package, holds the springs. A page fades out fully before the next one comes, because two pages on top of each other cannot be read. Settings are saved when nothing moves, since writing them to disk can take 100 ms.

## Web page and releases

`site/` follows the look of blood-lang.org, with our own small stylesheet. The prompt on it stays one line; everything an agent has to know is in `skills/bloodcast/setup.md`, so that it can improve without changing the prompt.

## Snippets, still different from Raycast

- Arguments are asked for in a form, not beside the search text.
- `{calculator}` and `{browser-tab}` stay as written, and dates ignore `locale`.
- `{selection}` is the highlighted text Wayland calls the primary selection. Some programs do not set it.

Pasting puts the text on the clipboard, presses Shift+Insert through a virtual keyboard, and puts the old text back after 0.7 seconds.

## Trap

Hyprland can release a shared-memory buffer straight after a commit, so the same buffer may be reused for the next frame. Send every frame whole, and never compare it with the contents of "the other" buffer.
