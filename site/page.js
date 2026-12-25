"use strict"

function choose(tab, focus) {
  for (const other of tab.parentElement.children) {
    const on = other === tab
    other.setAttribute("aria-selected", String(on))
    other.tabIndex = on ? 0 : -1
    document.getElementById(other.getAttribute("aria-controls")).hidden = !on
  }
  if (focus) tab.focus()
}

for (const list of document.querySelectorAll("[role=tablist]")) {
  const tabs = [...list.children]
  list.addEventListener("click", e => { const tab = e.target.closest("[role=tab]"); if (tab) choose(tab) })
  list.addEventListener("keydown", e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    choose(tabs[(tabs.indexOf(document.activeElement) + step + tabs.length) % tabs.length], true)
  })
}

const system = navigator.userAgentData?.platform || navigator.platform || navigator.userAgent
const yours = /win/i.test(system) ? "windows" : /mac/i.test(system) ? "mac" : "linux"
document.querySelector(`.get.${yours}`).dataset.yours = ""

for (const prompt of document.querySelectorAll(".prompt")) {
  const words = prompt.querySelector(".words"), said = prompt.querySelector(".copy")
  let timer
  prompt.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(words.textContent)
      said.textContent = "copied"
      prompt.dataset.copied = ""
    } catch {
      // Not allowed: select it, so that Ctrl+C does it.
      getSelection().selectAllChildren(words)
      return
    }
    clearTimeout(timer)
    timer = setTimeout(() => { said.textContent = "copy"; delete prompt.dataset.copied }, 1600)
  })
}

// Bands come up as they are reached. Without this they are simply there.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const eye = new IntersectionObserver(seen => {
    for (const s of seen) if (s.isIntersecting) { s.target.classList.add("seen"); eye.unobserve(s.target) }
  }, { rootMargin: "0px 0px -12% 0px" })
  for (const band of document.querySelectorAll(".band")) { band.classList.add("wait"); eye.observe(band) }
}
