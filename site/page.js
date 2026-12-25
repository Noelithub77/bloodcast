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
if (/win/i.test(system)) choose(document.getElementById("t-windows"))
else if (/mac/i.test(system)) choose(document.getElementById("t-mac"))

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
