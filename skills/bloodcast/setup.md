# Set up Bloodcast for someone

You were asked to set up Bloodcast on a person's computer. Do the work yourself, ask little, and ask before anything that replaces what they use now.

## 1. Find out where you are

Look at the system first, then confirm in one question with your guess filled in:

- **Which system:** Linux (Hyprland, another Wayland desktop, GNOME or X11), macOS on Apple silicon, or Windows. If you run somewhere else than their computer, ask.
- **Ready-made or built:** the finished program is the default. Build from source if they want to change Bloodcast itself.
- **Which key opens it:** suggest `Alt Space`. Look at what the key does now and say so.
- **What it replaces:** another launcher or clipboard manager may stay. Two clipboard managers at once get in each other's way, so ask before turning one off, and tell them how to turn it back on.

## 2. Install

### Linux

Needs a 64-bit Intel or AMD processor from about 2013 on, and glibc 2.34 or newer.

```sh
curl -fL https://github.com/Noelithub77/bloodcast/releases/latest/download/bloodcast-linux-x86_64.tar.gz | tar -xz -C /tmp
install -Dm755 /tmp/bloodcast/bloodcast ~/.local/bin/bloodcast
```

Start it with the session, so that the clipboard history is always recorded. Write `~/.config/systemd/user/bloodcast.service`:

```ini
[Unit]
Description=Bloodcast launcher and clipboard history
After=graphical-session.target
PartOf=graphical-session.target

[Service]
ExecStart=%h/.local/bin/bloodcast
Restart=on-failure
RestartSec=1
KillMode=process

[Install]
WantedBy=graphical-session.target
```

Then `systemctl --user enable --now bloodcast`. On a desktop that never starts `graphical-session.target`, use its own autostart instead.

Bind the key to `~/.local/bin/bloodcast toggle`:

- **Hyprland:** in the person's own key file, in the language it is written in: `bind = ALT, SPACE, exec, ~/.local/bin/bloodcast toggle`, or the same through `hl.bind` in Lua. Check with `hyprctl configerrors`.
- **GNOME:** add a custom shortcut in Settings, Keyboard, or with `gsettings`. Keep the shortcuts already in the list. `Alt Space` is the window menu there, so free it first. If Enter does not paste, the entry is on the clipboard and `Ctrl V` works.
- **Others:** the desktop's own shortcut settings.

### Windows

```powershell
$zip = "$env:TEMP\bloodcast.zip"; $to = "$env:LOCALAPPDATA\Programs"
Invoke-WebRequest https://github.com/Noelithub77/bloodcast/releases/latest/download/bloodcast-windows-x86_64.zip -OutFile $zip
Expand-Archive $zip $to -Force
Start-Process "$to\bloodcast\bloodcast.exe"
```

- It opens with `Alt Space` by itself, unless another program such as Raycast or PowerToys Run already holds that key.
- To start it with Windows, put a shortcut to it in `shell:startup`. Ask first.
- The program is not signed, so Windows may warn about it. Tell the person; do not switch protection off.
- It runs on ARM computers too, through Windows' own translation.

### macOS

Needs Apple silicon. This version is new and has only been tried on macOS 15 and 26 on GitHub's Macs, so say so and check each step.

```sh
curl -fL https://github.com/Noelithub77/bloodcast/releases/latest/download/bloodcast-macos-arm64.tar.gz | tar -xz -C /tmp
mkdir -p ~/.local/bin && install -m755 /tmp/bloodcast/bloodcast ~/.local/bin/bloodcast
```

- It opens with `Option Space` by itself, unless another program holds that key. Raycast often does.
- To start it at login, write a launch agent to `~/Library/LaunchAgents/in.allpyq.bloodcast.plist` with `ProgramArguments`, `RunAtLoad` and `KeepAlive`, and load it with `launchctl bootstrap gui/$(id -u)`. Ask first.
- Pasting into other programs needs Accessibility, in System Settings, Privacy & Security. The person has to allow it. Without it, entries land on the clipboard and `Cmd V` works. It has to be allowed again after each new version, because the program is not signed.
- Downloaded with a browser, macOS will probably refuse to open it at first. The person can allow it in Privacy & Security. Do not switch Gatekeeper off.
- There are no tray menus, notes or input methods there yet.

### From source

Install Blood 0.0.23 from <https://github.com/anomalyco/blood> and read its skill, then follow "Build and run" in [`SKILL.md`](SKILL.md). Windows also needs LLVM and the Visual Studio Build Tools. Keep the person's copy in a folder of its own, or in a fork.

## 3. Make it theirs

Use what you already know about the person: this conversation, your memory and the instructions they gave you. Do not search their files, mail or clipboard history for it. If you want to look somewhere, ask.

Read [`ideas.md`](ideas.md), which lists the ways Bloodcast can be extended, and pick what fits them. Suggest three to five things at a time, each with the reason. They choose, then you write. Always include snippets:

- **Snippets** for what they type often: a sign-off, a delivery address, a review reply, a commit or bug report outline, a prompt they keep giving to agents. Use `{cursor}`, `{date}` and `{argument name="who"}` where they save typing.
- **Quicklinks** for where they go often, or a search such as `https://github.com/search?q={argument name="query"}`.
- **One bigger idea** that changes the source, so that they know it is possible.

If you know nothing about them, use the questions in `ideas.md` and suggest from the answers. Never put a password, key or card number in a snippet: the files are not encrypted.

Coming from Raycast, its snippet and quicklink exports work as they are. For other programs, convert as "Write or port snippets" says.

The files are `snippets.json`, `quicklinks.json` and `settings.json`, in `~/.config/bloodcast` on Linux and macOS, and `%APPDATA%\bloodcast` on Windows. Add to what is there, never replace it. [`SKILL.md`](SKILL.md) has the formats.

## 4. Check and hand over

1. Run `bloodcast toggle` and make sure it opens. Ask the person to press their key.
2. Tell them in a few lines: the key, `Ctrl K` for actions on anything, what you added, what you turned off and how to undo it.
3. Say that they can ask you for more. A new command or source is usually one file, and a rebuild takes about a second.
