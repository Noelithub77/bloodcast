// How long the panel takes to be on the screen: opened by a running copy, and with a fresh start.
// Leaves no copy running.
ObjC.import('Cocoa')
const now = () => $.NSProcessInfo.processInfo.systemUptime * 1000
const shown = () => ObjC.deepUnwrap(ObjC.castRefToObject($.CGWindowListCopyWindowInfo(1, 0))).some(w => w.kCGWindowOwnerName == 'bloodcast')
function run(argv) {
  const say = word => $.NSTask.launchedTaskWithLaunchPathArguments(argv[0], [word])
  const until = want => { const from = now(); while (shown() != want && now() - from < 5000); return now() - from }
  const rest = () => delay(0.4)
  const time = () => { const from = now(); say('show'); until(true); return Math.round(now() - from) }
  const [open, fresh] = [[], []]
  for (let i = 0; i < 7; i++) { open.push(time()); rest(); say('hide'); until(false); rest() }
  for (let i = 0; i < 5; i++) { say('quit'); delay(0.8); fresh.push(time()); rest() }
  say('quit'); delay(0.5)
  const look = now(); for (let i = 0; i < 20; i++) shown()
  return `opening: ${open.join(' ')} ms\nfresh start: ${fresh.join(' ')} ms\n(looking takes ${Math.round((now() - look) / 20)} ms)`
}
