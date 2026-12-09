let typed = ''
let lastKeyAt = 0

window.addEventListener('keydown', event => {
  if (event.isComposing || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
  const target = event.target
  if (target instanceof Element && target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) return
  if (event.key.length !== 1) { typed = ''; return }
  const now = Date.now()
  typed = `${now - lastKeyAt > 2000 ? '' : typed}${event.key.toLowerCase()}`.slice(-3)
  lastKeyAt = now
  if (typed === 'jia') {
    typed = ''
    window.location.assign('https://jiakesaria.com')
  }
})
