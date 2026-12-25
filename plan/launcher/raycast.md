# Raycast reference

What Bloodcast copies in layout and behaviour. Measured on Raycast 2.18.1 for Windows, in logical pixels at 100% scale. "Manual" means it comes from [Raycast's manual](https://manual.raycast.com) and was not seen in the app.

## Window

| Element | Size |
|---|---|
| Window | 825 x 523 |
| Header | 72, text at 55 from the left, a mark at 18 |
| Footer | 45 |
| Row | 42 high, 9 inset, radius 6, icon 24 |
| First heading and first row | centred 16 and starting 36 below the header |
| Search text, title, heading, footer, key caps | 20, 14 to 15, 12 to 13, 13 to 14, 11 to 12 |

| Surface | Colour |
|---|---|
| Window | `#1a1a1a` |
| Form field, its outline, focused outline | `#262626`, `#484848`, `#8c8b8c` |
| Selected row, dividers | `#313031` |
| Floating menu, its selected row | `#363636`, `#4a494a` |

## Actions panel

- 385 wide, at most 308 high, 9 from the right edge and just above the footer. It shrinks while filtering and keeps its lower edge.
- The selected item's name is at the top, rows are 35 high, sections are divided by lines, and the search field is at the bottom.
- Icon at the left, key caps at the right. Destructive actions are red.
- Destructive actions ask first: a dialog of 369 x 206 over a dimmed window, with a red button at the left and Cancel at the right.
- Results of an action appear at the left of the footer, with a green dot.

## Keys

Seen in the app, which differs from the manual in places.

| Keys | Do |
|---|---|
| Enter, Ctrl+Enter, Ctrl+Shift+Enter | First, second, third action |
| Ctrl+K | Actions |
| Up, Down, Alt+P, Alt+N | Move by a row, stopping at the ends |
| Alt+Up, Alt+Down, Page Up, Page Down | Move by five rows |
| Ctrl+Up, Ctrl+Down | Move by a section |
| Alt+B, Alt+F | Caret left, right |
| Esc | Clear, go back, then close |
| Shift+Esc | To the main search |
| Ctrl+W | Close |
| Ctrl+, | Settings |

| Action | Keys |
|---|---|
| Show in file manager | Ctrl+Alt+Enter |
| Add to favourites | Ctrl+Shift+F |
| Copy path, copy name, copy deeplink | Ctrl+Alt+C, Alt+Shift+C, Ctrl+Shift+C |
| Configure command, extension | Ctrl+Shift+comma, Ctrl+Alt+comma |
| Hide, quit, force quit, restart app | Ctrl+Shift+H, Ctrl+Q, Ctrl+Shift+Q, Ctrl+R |
| Disable command | Ctrl+Alt+Shift+D |

Closing keeps the search for 90 seconds.

## Search

Order of strength (manual): exact alias, start of an alias, title, subtitle and keywords, then habit. Favourites come first while nothing is typed. When nothing matches, fallback commands are offered under a heading that repeats the search.

## Snippets

**List:** list of 314 beside a detail of 511. The detail shows the text, then Name, Content Type, Modified and Created under "Information". A tag filter sits in the header.

**Actions:**

| Action | Keys |
|---|---|
| Paste | Enter |
| Copy to Clipboard | Ctrl+Enter |
| Pin Snippet | Ctrl+. |
| Edit Snippet | Ctrl+E |
| Duplicate Snippet | |
| Create Snippet | Ctrl+N |
| Export Snippet... | Ctrl+Alt+Shift+S |
| Delete Snippet | Ctrl+D |
| Delete All Local Snippets | Ctrl+Alt+D |

**Form:** the text at the left (339 x 300, 62 from the left, 97 from the top); Name & Icon, Keyword and Tags at the right (340 wide, 25 away, fields 37 high at 97, 184 and 272). Errors are red, beside the label: "Snippet cannot be empty", "Name cannot be empty". Ctrl+Enter saves.

**File format:** a JSON array of `{"name", "text", "keyword"}`; `keyword` is optional.

**Placeholders:** `{clipboard offset=1}`, `{cursor}`, `{date}`, `{time}`, `{datetime}`, `{day}`, `{uuid}`, `{argument name="" default="" options="a,b"}`, `{snippet name=""}`, `{calculator}`, `{selection}`, `{browser-tab}`.

- Dates take `offset="+3h -30m"` (`m` minutes, `h`, `d`, `M` months, `y`), `format="yyyy-MM-dd"` or `locale="fr-FR"`; not format and locale together.
- Changes follow a bar and can be chained: `uppercase`, `lowercase`, `trim`, `percent-encode`, `json-stringify`, `raw`.
- Up to three arguments; a repeated name reuses its value. `{cursor}` appears once. A snippet used by another may not use a third.

**Expansion (manual):** on or off; at once, or after a delimiter that is kept or dropped; a delay; a sound; excluded applications.

## Calculator

One card under the heading "Calculator": 808 x 137 at 9, 108, radius 6, in the colour of a selected row. The question is centred at 206 and the answer at 619, both about 26 px, with a badge 22 high below each ("Expression" and "Result", or the units' names). A line at 413 divides them, broken by an arrow. Operators are muted. Other results follow below.

Actions: copy answer (Enter), paste answer (Ctrl+Enter), copy question and answer (Ctrl+Alt+Shift+C), show history (Ctrl+Shift+H), pin (Ctrl+.), put answer in the search bar (Ctrl+Shift+Enter).

## Emoji and symbols

Eight columns of tiles, 90 to 91 square, 9 to 10 apart, 18 from the sides, from 108 down, radius 6, emoji 48 to 52. The selected tile has a bright thin outline and a tint. A category filter sits in the header, a count beside the heading, and the selected name at the left of the footer.

## Quicklink form

One centred column with labels at its left: fields from 214, 397 wide, 37 high. Link (78, 112 high), Name and icon (253), Open With (315), Tags (377). Ctrl+Enter saves.

## Settings

Its own window, 979 x 616: a searchable sidebar of 230 to 240, then rounded groups of rows with the label and description at the left and the control at the right. Each command has an alias, a hotkey and an on switch.
