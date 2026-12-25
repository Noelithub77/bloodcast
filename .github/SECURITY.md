# Security

Bloodcast keeps your clipboard history and can press keys, so please report problems privately.

Use [Report a vulnerability](https://github.com/Noelithub77/bloodcast/security/advisories/new) on GitHub. Say what someone could do with it and how to reproduce it. Leave out your own clipboard contents.

Only the newest version on `master` gets fixes.

## What to know

- The history is in `~/.local/share/bloodcast/clipboard`, readable only by you and not encrypted.
- Copies that a password manager marks as secret are not kept. Not every manager marks them; add the others to `skip_apps` in the settings.
- Bloodcast makes no network connections. A web search or a link opens in your browser.
- Blood is young, and so is Bloodcast.
