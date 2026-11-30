// Deters casual inspection only — source is always viewable by determined users.
// Blocks right-click, devtools shortcuts, and view-source shortcuts.

const isDevtoolsShortcut = (e) => {
  const key = e.key.toLowerCase()
  return (
    e.key === 'F12' ||
    (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(key)) ||
    (e.ctrlKey && !e.shiftKey && ['u', 's'].includes(key))
  )
}

document.addEventListener('contextmenu', (e) => e.preventDefault())
document.addEventListener('keydown', (e) => {
  if (isDevtoolsShortcut(e)) e.preventDefault()
})
