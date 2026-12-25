"use strict"
// Sound made on the spot, and blood that moves. Nothing here is needed to read the page.

const still = matchMedia("(prefers-reduced-motion: reduce)").matches

// ---- sound: every note is from D minor

let audio, out, noise
let muted = false
try { muted = localStorage.getItem("muted") === "1" } catch {}

/** Browsers allow sound only after the first press or key. */
function sound() {
  if (muted) return
  if (!audio) {
    if (!navigator.userActivation?.hasBeenActive) return
    audio = new AudioContext()
    out = audio.createDynamicsCompressor()
    out.connect(audio.destination)
    noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate)
    const n = noise.getChannelData(0)
    for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1
  }
  if (audio.state === "suspended") audio.resume()
  return audio
}

function swell(peak, attack, length, wait = 0) {
  const g = audio.createGain(), t = audio.currentTime + wait
  g.gain.setValueAtTime(.0001, t)
  g.gain.exponentialRampToValueAtTime(peak, t + attack)
  g.gain.exponentialRampToValueAtTime(.0001, t + length)
  g.connect(out)
  return g
}

function tone(from, to, peak, length, { type = "sine", attack = .003, wait = 0 } = {}) {
  const o = audio.createOscillator(), t = audio.currentTime + wait
  o.type = type
  o.frequency.setValueAtTime(from, t)
  o.frequency.exponentialRampToValueAtTime(to, t + length)
  o.connect(swell(peak, attack, length, wait))
  o.start(t)
  o.stop(t + length + .02)
}

function air(from, to, peak, length, { attack = .002, q = 1.1, wait = 0 } = {}) {
  const s = audio.createBufferSource(), f = audio.createBiquadFilter(), t = audio.currentTime + wait
  s.buffer = noise
  f.type = "bandpass"
  f.Q.value = q
  f.frequency.setValueAtTime(from, t)
  f.frequency.exponentialRampToValueAtTime(to, t + length)
  s.connect(f).connect(swell(peak, attack, length, wait))
  s.start(t, Math.random() * .4, length + .02)
}

const NOTES = [146.83, 174.61, 196, 220, 261.63, 293.66, 349.23, 392, 440]
const play = {
  tick() { air(3400, 2300, .16, .016); tone(1550, 780, .06, .024); tone(210, 120, .09, .045) },
  tab(n) { const f = NOTES[n % NOTES.length]; tone(f, f * .98, .14, .13, { type: "triangle" }); air(2600, 1500, .07, .02) },
  letter(n) { const f = NOTES[n % NOTES.length] * 2; tone(f, f, .07, .34, { type: "triangle" }); tone(f * 2, f * 2, .02, .2) },
  copy() { tone(293.66, 293.66, .13, .12, { type: "triangle" }); tone(440, 440, .13, .24, { type: "triangle", wait: .07 }); air(4200, 2600, .06, .03) },
  grow(length) { tone(58.27, 77.8, .13, length, { type: "sawtooth", attack: length * .7 }); tone(116.5, 155.6, .05, length, { attack: length * .7 }) },
  fire() { air(500, 5200, .22, .34, { attack: .12, q: .9 }); tone(90, 520, .16, .3, { attack: .1, type: "triangle" }); tone(150, 42, .34, .4, { wait: .26 }); air(1800, 240, .24, .3, { wait: .26 }) },
  plop(size) { const f = 520 - size * 30; tone(f * .55, f * 1.5, .1, .09); air(1400, 500, .03, .05) }
}
const say = (what, ...with_) => { if (sound()) play[what](...with_) }

const speaker = document.querySelector(".speaker")
function shown() {
  speaker.setAttribute("aria-pressed", String(!muted))
  speaker.title = muted ? "Sound off" : "Sound on"
}
shown()
speaker.hidden = false
speaker.addEventListener("click", () => {
  muted = !muted
  try { localStorage.setItem("muted", muted ? "1" : "0") } catch {}
  shown()
  say("copy")
})

document.addEventListener("click", e => {
  const hit = e.target.closest?.("button, a")
  if (!hit || hit === speaker || hit.classList.contains("fire")) return
  if (hit.role === "tab" || hit.getAttribute("role") === "tab") {
    say("tab", [...hit.parentElement.children].indexOf(hit))
    if (hit.closest("#numbers") && !still) say("grow", .9)
  } else say(hit.classList.contains("prompt") ? "copy" : "tick")
})
document.querySelectorAll(".mark i").forEach((letter, n) => letter.addEventListener("pointerenter", () => say("letter", n)))

// ---- the drop in the name can be fired

const shots = []
let sky, brush
function firing() {
  brush.clearRect(0, 0, innerWidth, innerHeight)
  const now = performance.now()
  for (const s of shots) {
    const t = (now - s.start) / 1000
    if (t < .45) {
      const head = Math.min(1, t / .16), tail = Math.max(0, (t - .1) / .3), x = k => s.x + s.far * k * .7071, y = k => s.y - s.far * k * .7071
      const g = brush.createLinearGradient(x(tail), y(tail), x(head), y(head))
      g.addColorStop(0, "#c4122f00"); g.addColorStop(.7, "#dc1f3a"); g.addColorStop(1, "#ffd9d6")
      brush.strokeStyle = g; brush.lineCap = "round"; brush.lineWidth = 9 * (1 - t / .5)
      brush.beginPath(); brush.moveTo(x(tail), y(tail)); brush.lineTo(x(head), y(head)); brush.stroke()
    }
    for (const d of s.drops) {
      const age = t - d.wait
      if (age < 0) continue
      const x = d.x + d.vx * age, y = d.y + d.vy * age + 700 * age * age
      d.gone = y > innerHeight + 20
      const speed = Math.hypot(d.vx, d.vy + 1400 * age), long = 1 + Math.min(1.6, speed / 700)
      brush.save(); brush.translate(x, y); brush.rotate(Math.atan2(d.vy + 1400 * age, d.vx)); brush.scale(long, 1 / Math.sqrt(long))
      brush.fillStyle = d.color; brush.beginPath(); brush.arc(0, 0, d.r, 0, 7); brush.fill(); brush.restore()
    }
  }
  for (let i = shots.length; i--;) if (shots[i].drops.every(d => d.gone)) shots.splice(i, 1)
  if (shots.length) requestAnimationFrame(firing)
  else { sky.remove(); sky = undefined }
}

const drop = document.querySelector(".fire")
drop.addEventListener("click", () => {
  say("fire")
  if (still) return
  const box = drop.getBoundingClientRect(), x = box.right - box.width * .25, y = box.top + box.height * .25, far = Math.hypot(innerWidth, innerHeight)
  if (!sky) {
    sky = document.createElement("canvas")
    sky.className = "sky"
    const sharp = Math.min(devicePixelRatio, 2)
    sky.width = innerWidth * sharp; sky.height = innerHeight * sharp
    brush = sky.getContext("2d")
    brush.scale(sharp, sharp)
    document.body.append(sky)
  }
  const drops = []
  for (let i = 0; i < 70; i++) {
    const at = Math.random() ** 2 * .5, turn = -Math.PI / 4 + (Math.random() - .5) * 1.5, v = 120 + Math.random() * 620
    drops.push({ x: x + far * at * .7071, y: y - far * at * .7071, vx: Math.cos(turn) * v, vy: Math.sin(turn) * v, r: 1 + Math.random() ** 3 * 8, wait: .03 + at * .25, color: ["#dc1f3a", "#c4122f", "#8d0f22"][i % 3] })
  }
  if (!shots.length) requestAnimationFrame(firing)
  shots.push({ x, y, far, drops, start: performance.now() })
  // The next one is thrown in.
  const shape = drop.firstElementChild
  shape.style.animation = "none"; shape.getBoundingClientRect(); shape.style.animation = ""
  document.querySelector("main").animate([{ transform: "translate(-5px, 4px)" }, { transform: "translate(3px, -3px)" }, { transform: "none" }], { duration: 180, delay: 90 })
})

// ---- a pool at the foot of the page

const pool = document.querySelector(".pool")
if (!still && "IntersectionObserver" in window) {
  const c = pool.getContext("2d"), STEP = 8, REST = 118
  let w = 0, h = 0, level = [], push = [], drips = [], seen = false, last = 0, next = 0, finger
  const fit = () => {
    const sharp = Math.min(devicePixelRatio, 2)
    w = pool.clientWidth; h = pool.clientHeight
    pool.width = w * sharp; pool.height = h * sharp
    c.setTransform(sharp, 0, 0, sharp, 0, 0)
    const n = Math.ceil(w / STEP) + 2
    level = new Float32Array(n); push = new Float32Array(n)
  }
  const poke = (x, force, wide = 3) => {
    const at = Math.round(x / STEP)
    for (let i = -wide; i <= wide; i++) if (push[at + i] !== undefined) push[at + i] += force * Math.cos(i / (wide + 1) * Math.PI / 2)
  }
  const step = dt => {
    for (let i = 0; i < level.length; i++) {
      const a = level[i - 1] ?? level[i], b = level[i + 1] ?? level[i]
      push[i] += ((a + b - 2 * level[i]) * 620 - level[i] * 9 - push[i] * 1.5) * dt
    }
    for (let i = 0; i < level.length; i++) level[i] += push[i] * dt
  }
  const frame = now => {
    if (!seen) return
    const dt = Math.min(.033, (now - last) / 1000)
    last = now
    if (now > next) {
      drips.push({ x: w * (.08 + Math.random() * .84), y: -10, v: 0, r: 3 + Math.random() * 6 })
      next = now + 500 + Math.random() * 1500
    }
    for (let i = 0; i < 4; i++) step(dt / 4)
    c.clearRect(0, 0, w, h)
    const top = h - REST
    c.fillStyle = "#dc1f3a"
    drips = drips.filter(d => {
      d.v += 1100 * dt; d.y += d.v * dt
      if (d.y > top - level[Math.round(d.x / STEP)]) { poke(d.x, -d.r * 34, 2); if (seen) say("plop", d.r); return false }
      c.beginPath(); c.ellipse(d.x, d.y, d.r * .8, d.r * (1 + d.v / 1400), 0, 0, 7); c.fill()
      return true
    })
    const line = () => { c.beginPath(); c.moveTo(0, top - level[0]); for (let i = 1; i < level.length; i++) { const x = i * STEP; c.quadraticCurveTo(x - STEP, top - level[i - 1], x - STEP / 2, top - (level[i - 1] + level[i]) / 2) } }
    const g = c.createLinearGradient(0, top - 20, 0, h)
    g.addColorStop(0, "#d81c38"); g.addColorStop(.35, "#8d0f22"); g.addColorStop(1, "#2a050b")
    line(); c.lineTo(w + STEP, h); c.lineTo(0, h); c.fillStyle = g; c.fill()
    line(); c.strokeStyle = "#ff8a8f"; c.lineWidth = 2; c.stroke()
    requestAnimationFrame(frame)
  }
  fit()
  addEventListener("resize", fit)
  pool.parentElement.addEventListener("pointermove", e => {
    const box = pool.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top, top = h - REST
    if (finger && Math.abs(y - top) < 90) poke(x, Math.max(-260, Math.min(260, (finger.y - y) * 9 - Math.abs(x - finger.x) * 2)))
    finger = { x, y }
  })
  pool.parentElement.addEventListener("pointerdown", e => {
    const x = e.clientX - pool.getBoundingClientRect().left
    poke(x, -420, 5)
    say("plop", 8)
  })
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !seen) { seen = true; last = performance.now(); requestAnimationFrame(frame) }
    else if (!e.isIntersecting) seen = false
  }).observe(pool)
}
