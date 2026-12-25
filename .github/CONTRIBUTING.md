# Contributing

Bug reports, ideas and pull requests are welcome, whether you write the code yourself or with an agent.

## Before you start

- **A bug:** open an issue with what you did, what happened and what you expected.
- **A small fix:** open a pull request straight away.
- **A new feature or a changed look:** open an issue first. Bloodcast follows Raycast's layout and keys, so say how Raycast does it if it does.
- **A security problem:** do not open an issue. See the [security policy](SECURITY.md).

Something only you need may be better in your own fork. [`skills/bloodcast/SKILL.md`](../skills/bloodcast/SKILL.md) shows you or your agent how.

## Set up

You need Linux or Windows, [Blood](https://github.com/anomalyco/blood) 0.0.23 and Clang. Windows also needs the Visual Studio Build Tools.

```sh
export PATH="$HOME/.blood/bin:$PATH" BLOOD_CC=clang
blood pkg fetch
blood check src && blood test
blood build bloodcast.main --release -o out/bloodcast
```

The skill also says where everything is and how to add a source or an action.

## Rules for the code

- Blood only: no C files, no C libraries beyond libc and no `std.Unsafe`. `src/sys/descriptors.blood` and, on Windows, `src/win32/api.blood` are the only files that call the system directly.
- Pure Blood packages are fine. Ask in an issue before adding one.
- Do not copy code from other launchers.
- Treat files, clipboard contents and answers from other programs as damaged or hostile. Answer with nothing rather than trap.
- Test what is easy to break: an edge case, an unsafe input, a bug that came back. Leave out tests that repeat the code.
- There is no formatter. Match the code around yours.

## Pull requests

- Keep each one to a single change, and say what changed and why.
- `blood check src` and `blood test` have to pass.
- For anything visible, add a screenshot with made-up data.
- Read and understand what you send, also when an agent wrote it. Credit people in commits, not tools.

Your contribution is under the project's licence, [GPL-3.0-only](../LICENSE).

## Releases

Push a tag such as `v0.1.0`. When the checks pass, the same programs become a release, and the web page links to it. The page is in `site/` and is published on every push that changes it.
