// The page works without this file. It adds the typed prompt, the screenshot tabs and viewer,
// the "you're on ..." download hint and the status bar.

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

function typePrompt() {
  const prompt = document.getElementById('typed')
  if (!prompt || reducedMotion) return
  const text = prompt.dataset.text
  let length = 0
  prompt.textContent = ''
  const typeNext = () => {
    length++
    prompt.textContent = text.slice(0, length)
    if (length < text.length) setTimeout(typeNext, 70 + Math.random() * 60)
  }
  setTimeout(typeNext, 400)
}

function setUpTabs() {
  const tabs = [...document.querySelectorAll('.tabs [role=tab]')]
  const select = (selected) => {
    for (const tab of tabs) {
      const isSelected = tab === selected
      tab.setAttribute('aria-selected', String(isSelected))
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !isSelected
    }
  }
  for (const tab of tabs) tab.addEventListener('click', () => select(tab))
  if (tabs.length) select(tabs[0])
}

// Click a screenshot to see it full size; Esc or a click closes it.
const viewer = document.getElementById('viewer')

function setUpViewer() {
  const image = viewer.querySelector('img')
  for (const screenshot of document.querySelectorAll('figure img')) {
    screenshot.addEventListener('click', () => {
      image.src = screenshot.src
      image.alt = screenshot.alt
      viewer.hidden = false
    })
  }
  viewer.addEventListener('click', () => (viewer.hidden = true))
}

function markYourDownload() {
  const agent = navigator.userAgent
  let os = null
  if (/Android/i.test(agent)) os = 'android'
  else if (/Windows/i.test(agent)) os = 'windows'
  else if (/Linux|X11/i.test(agent)) os = 'linux'
  const row = os && document.querySelector(`tr[data-os="${os}"]`)
  if (!row) return
  row.classList.add('yours')
  const hint = document.getElementById('os-hint')
  hint.textContent = `> looks like you're on ${os}.`
  hint.hidden = false
}

// The tmux-style status bar: the section on screen is highlighted, keys 1-6 jump to a section.
function setUpStatusBar() {
  const links = [...document.querySelectorAll('#status a[data-win]')]
  const sections = [...document.querySelectorAll('section[data-win]')]

  const highlightCurrent = () => {
    let current = sections[0]
    for (const section of sections) {
      if (section.getBoundingClientRect().top < innerHeight * 0.35) current = section
    }
    for (const link of links) link.classList.toggle('on', link.dataset.win === current.dataset.win)
  }
  addEventListener('scroll', highlightCurrent, { passive: true })
  highlightCurrent()

  addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !viewer.hidden) {
      viewer.hidden = true
      return
    }
    if (event.ctrlKey || event.metaKey || event.altKey) return
    const number = Number(event.key)
    if (number >= 1 && number <= links.length) {
      event.preventDefault()
      const target = document.querySelector(links[number - 1].getAttribute('href'))
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  })

  const clock = document.getElementById('clock')
  const showTime = () => {
    const now = new Date()
    clock.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  }
  showTime()
  setInterval(showTime, 15_000)
}

typePrompt()
setUpTabs()
setUpViewer()
markYourDownload()
setUpStatusBar()
