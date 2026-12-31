# Launcher plan

A keyboard launcher for Linux, macOS and Windows, written in Blood, with Raycast's layout and behaviour.

## Decided

- **Logo:** blood thrown like a comet, in `assets/icon.svg`. The same shape is the `mark` glyph in the search bar.
- **Own code, GPL-3.0-only.** Do not copy code from other launchers. Third-party packages keep their own licence notices.
- **Full Raycast parity** in layout, behaviour and shortcuts, with our own name, mark and icons. Raycast is the design, so new screens follow it rather than a mockup round.
- **Blood 0.0.28, pinned.** Blood is pre-alpha and makes no compatibility promise.
- **All Blood, no unsafe code.** No C files, no C libraries beyond libc, no `std.Unsafe`. We read keyboard layouts and fonts ourselves, with every read bounds-checked.
- **No extension marketplace or runtime.** Anyone's agent extends or forks the source directly, guided by a skill in this repository.
- **Snippets are plain, portable data** that agents can write, import and convert, with all of Raycast's placeholders.
- **VS Code recent projects** are a source in the main search. Each source is one file under `src/sources/`, so adding one is a small, separate change.
- **Packages** may come from Blood's repository or other people, if they are pure Blood and not from a rival launcher. `svg` and `image` draw app icons.

## The trusted files

Wayland hands over keyboard layouts and pictures as open files beside the bytes of a socket. `std` has no call for that, so `src/sys/descriptors.blood` declares six libc functions: `malloc`, `malloc_trim`, `mallopt`, `memcpy`, `sendmsg` and `recvmsg`. The compiler cannot check those six signatures. Everything else goes through `std.sys` services. Replace the file if `std` gains such a call. `src/win32/api.blood` declares the Windows calls in the same way, and `src/mac/api.blood` those of macOS.

## Limits of our own text drawing

- Arabic, Malayalam and other scripts that join or reorder letters come out unjoined. HarfBuzz solves this, at the cost of a C library.
- Fonts with PostScript outlines are skipped, which includes Noto CJK.
- SVG icons that use masks or filters draw without them. Those that clip or hold a picture are replaced by a PNG from another theme where there is one.

## Order

Done: the window, apps, projects, Actions, snippets, clipboard history, windows, system commands, calculator, Killer, ports, tray, settings, aliases and hotkeys, emoji, quicklinks, file search, notes, the Omarchy menu, updates, themes, animation, GNOME through X11, Windows, macOS, window layouts and snippet expansion on Hyprland.

Next, none of it settled:

1. macOS: signing, starting at login, and a try on a real Mac.
2. Snippet expansion and window layouts on Windows and macOS.
3. Joined scripts, media.

## Clipboard history

Bloodcast is the clipboard manager itself, so no watcher runs beside it. `clipboard/index` has one line of JSON for each copy; pictures and texts over 600 bytes are files of their own, named by their content, so copying something twice stores it once. Only the index is in memory. Copies marked as passwords are skipped.

An empty clipboard is filled again only after a quarter of a second. Many programs let go of their last copy just before they make the next one, and filling it in between pushed the new copy off.

## Window layouts

The places are Raycast's. A tiled window floats while it has a place of its own, and Restore puts it back among the others. Gaps and borders are those of the desktop, so a half looks like a tile.

## Snippet expansion

- It reads the keyboards from `/dev/input`, because Wayland tells a program only what is typed in its own window. So it is off until chosen, and needs the group `input`. The last 64 letters are held in memory and written nowhere.
- Only devices that repeat keys by themselves are read. That leaves out buttons and the virtual keyboards of other programs.
- The program below hears the last key at the same time as we do, so we wait 12 ms before deleting the keyword.
- Letters follow the first layout of the keyboard, also after switching to another.

## Search

- What fits word for word comes first. Typos are forgiven only when nothing does: one in a word of four letters, two in a word of eight.
- What was chosen for the same words before moves up, and Up in an empty search brings back recent ones. Suggestions weigh how often, how lately and at which time of day something was used.

## Notes

- Raycast's floating notes, with Markdown shown as it is typed. The signs hide on every line but the caret's.
- The window is a program of its own that ends when closed, so notes cost nothing until wanted. A second `bloodcast notes` talks to the first through its own socket.
- It needs layers, so it is missing on Windows, macOS and GNOME. Pictures in notes and AI chat are left out.

## Memory

All threads share one heap (`mallopt`), because `malloc_trim` cannot empty the ones libc makes for other threads. The caret stops blinking after half a minute, so a forgotten panel does no work.

## File search

- It looks in the folders people use, taken from `user-dirs.dirs`, and those in `search_folders`. The filter in the header has the whole home as its second choice.
- Only everyday files are shown: documents, sheets, slides, pictures, music, films, archives and Markdown, listed in `src/files/kinds.blood`. Source code is not, and folders that hold a project are not entered.
- Nothing is saved. Reading the useful folders takes a few milliseconds and a whole home of 600,000 files a fraction of a second, so an index on the disk would only add something to go stale.
- Folders are read beside the drawing, level by level, and what was found is shown while the rest is read. All of it is let go when the page closes.
- Names are searched as one block of bytes, 32 at a time, and with several threads from 50,000 files on. A slip in a word is forgiven only when nothing fits.

## Updater

- A script asks pacman, the AUR, Flatpak, mise and Gear Lever at the same time and leaves one file for each, so the page opens with the last answers and none waits for the slowest. They are asked again after 15 minutes, or with Ctrl R.
- Another script installs, on its own, and writes a log. Bloodcast only reads along while it is open, so an update goes on when the panel closes and even when Bloodcast ends.
- Everything on Omarchy goes through `omarchy-update -y`, which takes a snapshot first. Elsewhere it is `yay`, `paru` or `pacman`.
- One package from pacman can be updated alone if no other needs it, after a question. The kernel, drivers and other parts of the system (`SYSTEM` in `check.blood`) only come with everything. pacman still checks what the package needs, and the system's own package lists stay as they are.
- A package counts as updated only when its version changed, whatever the program said.
- How it goes is told in the footer, on every page but its own: a line that fills, and a card when pointed at. It stays inside our window, not on the desktop, and leaves once the end was seen.
- Limits: if `sudo` asks for a password, a window of the system asks for it, and Omarchy's updater opens in a terminal. AppImages need Gear Lever. It asks GitHub, which allows 60 questions an hour, and can wait minutes for a server that is out of reach. An update cannot be stopped halfway.

## Tray and processes

- `src/sys/dbus.blood` speaks D-Bus itself. The tray is read after the first picture is on the screen, and shown from memory until then.
- A tray program that is an installed application is one entry with that application.
- **[chosen]** An app with a tray menu has an arrow. Shift+Enter unfolds the menu below its row (`src/launcher/tray_group.blood`), and Shift+Enter, from any row, or Escape folds it. It took the place of Ctrl+T; the page with its own search stays under Tray Menus.
- A program in the killer is matched to its app by window class or command, then by the unit the desktop started it in, then by the id of the app, such as `net.blip.Blip`. Only the first program of a unit counts, because tools an app starts are in it too. The rest get an icon of the theme by name, else the sign of a command or service.
- Applications are ended together, but every script of an interpreter is an entry of its own. Quitting one Python server by its port must not end the others.

## Main search

- **[chosen]** No rows to quit programs in the main search: one for every script drowned everything else. The killer does that.
- A command shows the keys that open it. Hyprland does not say what a key set from Lua runs, so `src/sys/bindings.blood` reads its files for that and asks it only which keys exist.
- **[chosen]** Convergence is the theme of whoever chose none, also on Omarchy.
- **[chosen]** Snippets are filled in from their own page, opened with a key such as Alt+Shift+Space. Those of one `group` are one entry that unfolds. Each stays a snippet of its own, so keywords, pins and older files keep working.
- The icon of a snippet follows from what it holds: an email address, a link, a phone number or a secret (`src/snippets/kinds.blood`). A group takes the icon its snippets share.
- **[chosen]** Both sides of the snippets page are lists with the same rows: a group shows its names beside it, as many as fit, with the domain of an address dim. Keywords are on caps. The facts of a group and the only heading are left out, since the row says the same.
- An empty snippets page, or a search that finds nothing, shows "Create Snippet" instead of "No Results". What was typed becomes the name, and also the text when it is an address, a link or a number.
- **[chosen]** `bloodcast run snippet-save`, on a key such as Super+Insert or from Actions on the snippets page, saves the text selected in any program at once, without a window. An address joins the group the others are in; other text is named after its first words. A note at the bottom says where it went for four seconds, and until then a click on Undo or the same key takes it back. The note is a program of its own (`src/snippets/pill.blood`), because the launcher's window takes the keyboard. Only on Wayland with layers.
- Next ideas, in no order: secrets shown as dots and kept in the keyring, the snippet used most in this program first, one entry that fills several fields.

## Services

- The last tab of the killer restarts Wi-Fi, Bluetooth, sound and services of systemd. Listed are the well-known ones in `KNOWN` (`src/sources/services.blood`) and those the person set up in their own folder. The rest stays out, because restarting something like D-Bus ends the session.
- A search in any tab of the killer finds them too. They come first only when they clearly fit better than every program, so that Enter on the name of a program still quits it.
- Wi-Fi and Bluetooth are switched off and on again, which needs no password. Bluetooth devices that were connected are connected again. Services of the system ask for the password in a window of the system.
- One waits for the other: they go through the same line of scripts as the Omarchy menu.

## Icons

- **[chosen]** No tiles. Our icons are lines with a soft fill, in the colours of the theme, one for each kind of thing. White on coloured tiles, as in Raycast, looked out of place beside themed app icons.
- The shapes in `src/draw/shapes.blood` are Tabler's (MIT); which colour goes with which is in `tints.blood`. A colour too close to the background moves towards that of the text.

## Systems

- **Wayland with layer shell** (`src/wayland`): paced by the compositor's frame callback.
- **X11** (`src/x11`): used when the layer shell is missing, as on GNOME. Pictures go through shared memory, because sending each one through the socket was too slow.
- **Windows** (`src/win32`): paced by `DwmFlush`. The icon Explorer gives is bigger than 32 pixels on a scaled screen.

- **macOS** (`src/mac`): tried only on GitHub's runners.
  - The panel is a titled `NSPanel` that shows nothing of its frame. A window without one may not have the keyboard unless a class of our own says so, and adding methods to a class needs `std.Unsafe`.
  - It never becomes the program in use, so pasting goes to the right window by itself.
  - Paced by a `CADisplayLink` that calls an `NSInvocation`, which needs no class of ours either. Pictures go through an `IOSurface`; as images, one for a Retina screen took 15 ms to hand over instead of 3.
  - The clipboard announces nothing, so its counter is read twice a second.
  - Pasting needs the Accessibility permission. macOS ties it to the exact program, so an unsigned build has to be allowed again after each change.
  - Windows are listed by program, because their titles need the permission to record the screen.
  - Dead keys and input methods do not work, since they need a class of our own.

## Animation

- The panel never waits for the disk before its first picture. Apps, projects, notes and themes are shown as they were the last time and read again beside the window (`run_errands` in `src/main.blood`), and so is what runs. With those files out of memory the first picture came after 40 to 100 ms; now it takes 6. Projects on a network drive are not looked up at all.

`motion`, Blood's own package, holds the springs. A page fades out fully before the next one comes, because two pages on top of each other cannot be read. Settings are saved when nothing moves, since writing them to disk can take 100 ms.

## Web page and releases

`site/` follows the look of blood-lang.org, with our own small stylesheet, set in Nunito. `play.js` makes its sounds and moving blood; the page works without it, and is still for those who ask for less motion. The prompt on it stays one line; everything an agent has to know is in `skills/bloodcast/setup.md`, so that it can improve without changing the prompt.

## Snippets, still different from Raycast

- Arguments are asked for in a form, not beside the search text.
- `{calculator}` and `{browser-tab}` stay as written, and dates ignore `locale`.
- `{selection}` is the highlighted text Wayland calls the primary selection. Some programs do not set it.

Pasting puts the text on the clipboard, presses Ctrl+V through a virtual keyboard, and puts the old text back after 0.7 seconds. Terminals get Shift+Insert, and so does everything on desktops that do not tell which window is in use. It is not for all, because egui programs do not know it on Linux and Firefox misses some of it.

## Traps

What an open panel or question is about is known by its row. Whatever refreshes a list has to wait while `Launcher.held()`, or the action goes to another entry, or past the end, which is a crash. Blood ends with code 101 then and leaves no core dump, only a line in the journal.

`uwsm-app` starts programs through systemd, which replaces `$name` and `${name}` in their arguments. `launch` doubles every `$` for that reason. A stand-in for `uwsm-app` in a test hides this.

Hyprland can release a shared-memory buffer straight after a commit, so the same buffer may be reused for the next frame. Send every frame whole, and never compare it with the contents of "the other" buffer.
