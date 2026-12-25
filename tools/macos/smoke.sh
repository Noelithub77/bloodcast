#!/bin/bash
# Drives the built program on a real desktop and saves what it shows. Used by the macOS workflow.
exe=$1 out=$2 failed=0 here=$(dirname "$0")
mkdir -p "$out"
check() { if [ "$2" = "$3" ]; then echo "ok    $1"; else echo "FAIL  $1: got '$2', not '$3'"; failed=1; fi; }
picture() { sleep 0.5; screencapture -x "$out/$1.png"; }
keys() { osascript -e "tell application \"System Events\" to $1" || failed=1; sleep 0.35; }
# The same for something that may take a moment, with how long it took.
soon() {
  local from now; from=$(perl -MTime::HiRes=time -e 'print time')
  for _ in $(seq 20); do now=$(eval "$2"); [ "$now" = "$3" ] && break; sleep 0.05; done
  check "$1 (after $(perl -MTime::HiRes=time -e "printf '%.1f', time - $from") s)" "$now" "$3"
}
# How many windows of ours the window server shows.
shown() {
  osascript -l JavaScript -e 'ObjC.import("CoreGraphics"); ObjC.import("Foundation");
    const all = ObjC.deepUnwrap(ObjC.castRefToObject($.CGWindowListCopyWindowInfo(1, 0)));
    all.filter(w => w.kCGWindowOwnerName == "bloodcast").length'
}
front() { osascript -e 'tell application "System Events" to get name of first process whose frontmost is true'; }
used() { ps -o cputime= -p "$pid" | awk -F'[:.]' '{ print ($1 * 60 + $2) * 1000 + $3 * 10 }'; }
memory() { footprint -p "$pid" 2>/dev/null | awk '/phys_footprint:/ { print $2 $3 }'; }

# The runners turn see-through things off.
defaults write com.apple.universalaccess reduceTransparency -bool false; killall Dock

"$exe" 2> "$out/said.txt" & pid=$!
sleep 1.5
check 'it stays running' "$(kill -0 $pid && echo yes)" yes
kill -0 $pid || { cat "$out/said.txt"; exit 1; }
echo "memory before it was ever open: $(memory)"
printf 'start\n' > /tmp/pad.txt; open -a TextEdit /tmp/pad.txt; sleep 3
echo "in front: $(front)"

"$exe" toggle; sleep 1; check 'toggle opens it' "$(shown)" 1
check 'the program below stays in use' "$(front)" TextEdit
picture 1-main
keys 'keystroke "calc"'; picture 2-search
keys 'keystroke "k" using command down'; picture 3-actions
keys 'key code 53'; keys 'keystroke "a" using command down'; keys 'keystroke "12*7.5"'; picture 4-calculator
keys 'key code 36'; soon 'copying an answer closes it' shown 0
soon 'the answer is on the clipboard' pbpaste 90
keys 'key code 49 using option down'; sleep 0.5; check 'Option+Space opens it' "$(shown)" 1
keys 'key code 53'; check 'Escape closes it' "$(shown)" 0

printf 'hello from bloodcast' | pbcopy; sleep 1; printf '#c4122f' | pbcopy; sleep 1
screencapture -xc -R 0,0,200,100; sleep 1.5
"$exe" toggle clipboard; picture 5-clipboard
keys 'keystroke "hello"'; keys 'key code 36'; sleep 0.7; picture 6-pasted
check 'a history entry goes back on the clipboard' "$(pbpaste)" 'hello from bloodcast'
index=~/.local/share/bloodcast/clipboard/index
check 'the history has the text, the colour and the picture' "$(grep -o -e 'hello from bloodcast' -e c4122f -e image/png "$index" | sort -u | wc -l | tr -d ' ')" 3
keys 'keystroke "s" using command down'; sleep 0.5
check 'the entry was pasted into TextEdit' "$(cat /tmp/pad.txt)" 'hello from bloodcaststart'

mkdir -p ~/.config/bloodcast; echo '{ "material": "glass", "hotkeys": { "ports": "Super Shift K" } }' > ~/.config/bloodcast/settings.json
python3 -m http.server 8123 > /dev/null 2>&1 & server=$!; sleep 2
"$exe" toggle; picture 10-glass; keys 'key code 53'
keys 'keystroke "k" using {control down, shift down}'; sleep 1; check 'a hotkey from the settings opens its page' "$(shown)" 1
sleep 2; picture 13-ports; /usr/sbin/lsof -nP -iTCP -sTCP:LISTEN -Fpn | tr '\n' ' '; echo; keys 'key code 53'; keys 'key code 53'; kill $server
rm ~/.config/bloodcast/settings.json
"$exe" toggle; keys 'keystroke "calculator"'; picture 9-before-enter; keys 'key code 36'; sleep 3
check 'Enter opens an application' "$(front)" Calculator; pgrep -lf Calculator
"$exe" toggle windows; picture 7-windows; keys 'key code 53'; keys 'key code 53'
"$exe" toggle; sleep 0.6; osascript -l JavaScript "$here/click.js" 300 612; sleep 0.3; check 'a click inside leaves it open' "$(shown)" 1
osascript -l JavaScript "$here/click.js" 300 560; picture 12-clicked
"$exe" show; osascript -l JavaScript "$here/click.js" 1000 300; sleep 0.5; check 'a click outside closes it' "$(shown)" 0
"$exe" toggle processes; sleep 2.5; picture 8-processes; echo "memory while open: $(memory)"
keys 'key code 53'; keys 'key code 53'; sleep 1; check 'it is closed again' "$(shown)" 0

before=$(used); sleep 10; echo "hidden: $(($(used) - before)) ms of processor time in 10 s, memory $(memory)"
vmmap --summary "$pid" 2>/dev/null | awk '/^REGION TYPE|^MALLOC|^CG|^CoreAnimation|^IOSurface|^IOAccel|^TOTAL|^VM_ALLOC|^__DATA/' > "$out/memory.txt"
"$exe" toggle emoji; picture 11-emoji; keys 'key code 53'; keys 'key code 53'
osascript -l JavaScript "$here/times.js" "$exe"
echo "on disk: $(du -k "$exe" | cut -f1) KB"
check 'quit ends it' "$(kill -0 $pid 2>/dev/null || echo gone)" gone
cat "$out/said.txt"
exit $failed
