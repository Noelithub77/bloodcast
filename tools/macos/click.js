// Moves the pointer to a place on the screen and clicks there.
ObjC.import('CoreGraphics')
function run(argv) {
  const at = $.CGPointMake(Number(argv[0]), Number(argv[1]))
  // Moved, down and up.
  for (const kind of [5, 1, 2]) { $.CGEventPost(0, $.CGEventCreateMouseEvent(null, kind, at, 0)); delay(0.08) }
}
