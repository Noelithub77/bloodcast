# Ways to make Bloodcast someone's own

Everything about Bloodcast can change, because the person has its whole source and an agent. This is a list to pick from, not to read out. Choose the few that fit what you know about them, offer those first, then ask what else they wish a key press could do.

"File" changes work the next time the launcher opens. "Source" changes need a build, which takes about a second after the first one, and a copy or fork of the repository.

## Things to ask

- What do you type again and again?
- Which sites, folders and projects do you open every day?
- What do you still leave the keyboard for?
- Which commands do you look up each time?
- What do you check so often that it should be one key away?
- What do you miss from the launcher you use now?

## Text

| Idea | How |
|---|---|
| Sign-offs, addresses, replies, meeting notes, invoices, release notes | File: `snippets.json` |
| The prompts they give to agents, with `{argument}` and `{clipboard}` filled in | File: `snippets.json` |
| Templates for commits, bug reports, reviews and tests in their own style | File: `snippets.json` |
| A daily note, a meeting note or a plan, written for them and opened | File: a `.md` file in the notes folder, then `bloodcast notes ID` |
| Answers in each language they write | File: `snippets.json`, one tag for each |
| Snippets from Raycast, Espanso or another program | File: convert them |
| A new placeholder, such as the current Git branch | Source: `src/snippets/placeholders.blood` |

## Going somewhere

| Idea | How |
|---|---|
| Repositories, boards, calendars, dashboards, course pages | File: `quicklinks.json` |
| Search GitHub, documentation, maps, a shop or a wiki with one word | File: a quicklink with `{argument name="query"}` |
| Another search engine | File: `web` in `settings.json` |
| Notes, bookmarks, SSH hosts, containers, virtual machines | Source: a new file in `src/sources/` |
| Projects of another editor | Source: like `src/sources/projects.blood` |

## Doing something

| Idea | How |
|---|---|
| Their own programs for lock, sleep and shutdown | File: `commands` in `settings.json` |
| Run their scripts by name | Source: a source that lists a folder of scripts |
| Switch sound output, Wi-Fi, Bluetooth, monitors or the wallpaper | Source: a source that runs the program they already use for it |
| Start or stop a development server, a container or a service | Source: a source, with an action for each step |
| Add a task or a note to where they keep them | Source: a command with a form |
| Another action on what is there, such as "Open in editor" on a file | Source: `src/launcher/actions.blood` |
| Start work: open the project, its site and its chat at once | Source: one item that runs their script |

## Seeing something

| Idea | How |
|---|---|
| Pull requests waiting for them, failed builds, open issues | Source: a source that reads a file kept fresh in the background |
| Today's meetings, timers, clocks of other cities | Source |
| Battery, disk space, temperature | Source |
| Conversions and units they need | Source: next to the calculator in `src/sources/` |

Anything from the network must be fetched in the background and read from a file, so that the panel still opens at once.

## Look and keys

| Idea | How |
|---|---|
| A theme from their wallpaper, desktop or brand | Source: `src/themes/` |
| Solid, glass, acrylic or mica; themed icons; animations on or off | File: `settings.json` |
| Short words and keys for what they open most | File: `aliases` and `hotkeys` |
| Favourites at the top, and hiding what they never use | File: `favorites` and `hidden` |
| Larger text, a wider panel, another order of sections | Source: `src/draw/view.blood`, `src/launcher/` |
| Different keys than Raycast's | Source: `src/launcher/actions.blood` |

## Clipboard

| Idea | How |
|---|---|
| How long it remembers, how much space it takes, programs it ignores | File: `clipboard` in `settings.json` |
| Actions on a copy: clean a link, format JSON, turn it into a snippet | Source: `src/launcher/actions.blood` |

## Whole pages

A page of its own with a list and a preview, as the clipboard has, or a grid, as the emoji have: `src/launcher/*_pages.blood` are the examples. Someone could keep recipes, contacts, colours, flash cards or a reading list there.

## How to offer

1. Suggest three to five, in their own words: "You open three repositories a day, so I would put them under `r`." Say where each guess comes from.
2. Do the file changes they pick straight away, so that they see something at once.
3. Then offer one bigger idea that needs the source.
4. When something would help others too, suggest a pull request.
