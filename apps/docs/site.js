import { pages, repo, content } from './pages.js'
import { mount, names } from '../../packages/ui/index.js'
import { icon } from '../../packages/icons/index.js'
import { wireDemo } from '../../examples/showcase.js'
import { wireMotion } from '../playground/motion.js'
import { wireComponents } from '../playground/components.js'
const q = (s) => document.querySelector(s),
  root = document.documentElement
let lang = localStorage.lang === 'en' ? 'en' : 'ko',
  timer
root.dataset.theme = localStorage.theme === 'dark' ? 'dark' : 'light'
const t = (a, b) => (lang === 'ko' ? a : b)
const label = (id, name, txt = '') =>
  `<button id="${id}" aria-label="${name}" title="${name}">${txt}</button>`
const drawer = (open) => {
  q('aside').classList.toggle('open', open)
  q('#drawer').setAttribute('aria-expanded', open)
  q('#shade').hidden = !open
  q('main').inert = open
  if (open) q('aside a').focus()
  else q('#drawer').focus()
}
function render(focus = false) {
  root.lang = lang
  const page = pages.find((x) => x[0] === location.hash.slice(1).split('/')[0]) || pages[0],
    id = page[0],
    title = t(page[2], page[3])
  document.title = title + ' · JIT FORM'
  const sections = {
    0: t('소개', 'Introduction'),
    3: t('기초', 'Foundations'),
    10: t('개발', 'Development'),
    14: t('리소스', 'Resources'),
  }
  const nav = pages
    .map(
      ([k, i, a, b], j) =>
        (sections[j] ? '<div>' + sections[j] + '</div>' : '') +
        `<a href="#${k}" ${k === id ? 'aria-current="page"' : ''}>${icon(i)}${t(a, b)}</a>`,
    )
    .join('')
  q('#shell').innerHTML = `<a href="#main" class="skip">${t('본문으로 이동', 'Skip to content')}</a>
 <header>${label('drawer', t('메뉴', 'Menu'), icon('menu', 22))}
 <a class="brand" href="#overview"><svg width="30" height="30" viewBox="0 0 36 36" aria-hidden="true"><path fill="currentColor" d="M0 32 12 4h6L6 32zm10 0L22 4h6L16 32zm10 0L32 4h4v5L26 32z"/></svg>JIT FORM</a><a class="version" href="#changes">v0.1.0</a>
 ${label('find', t('검색', 'Search'), icon('search') + '<span>' + t('문서 검색', 'Search docs') + '</span><kbd>Ctrl K</kbd>')}
 ${label('language', t('Switch to English', '한국어로 전환'), icon('globe') + ' ' + t('KO', 'EN'))}
 ${label('theme', t('테마 전환', 'Toggle theme'), icon(root.dataset.theme === 'light' ? 'moon' : 'sun', 20))}
 <a class="github" href="${repo}">GitHub ${icon('external', 15)}</a></header>
 <div id="shade" hidden></div><aside><nav>${nav}</nav></aside>
 <main id="main" tabindex="-1"><div class="page ${id}">${id === 'overview' ? '' : `<h1>${title}</h1>`}${content(id, t)}
 <footer>JIT STUDIO <span>DESIGN WITH INTENT.</span></footer></div></main>`
  q('.skip').onclick = (e) => {
    e.preventDefault()
    q('main').focus()
  }
  q('#theme').onclick = () => {
    root.dataset.theme = localStorage.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
    q('#theme').innerHTML = icon(root.dataset.theme === 'light' ? 'moon' : 'sun', 20)
    if (q('#mode')) {
      q('#mode').value = root.dataset.theme
      q('#mode').dispatchEvent(new Event('change', { bubbles: true }))
    }
  }
  q('#language').onclick = () => {
    lang = localStorage.lang = lang === 'ko' ? 'en' : 'ko'
    render()
    q('#language').focus()
  }
  q('#drawer').onclick = () => drawer(q('#shade').hidden)
  q('#shade').onclick = () => drawer(false)
  q('nav').onclick = () => {
    if (!q('#shade').hidden) drawer(false)
  }
  q('#find').onclick = search
  if (q('#typeInput'))
    q('#typeInput').oninput = (e) =>
      document.querySelectorAll('.tester span').forEach((el) => (el.textContent = e.target.value))
  if (id === 'playground') wireComponents(q, t, lang)
  if (id === 'motion') wireMotion(q)
  if (q('.showcase')) wireDemo(q, t)
  if (focus) {
    q('main').focus()
    scrollTo(0, 0)
  }
}
function search() {
  const dialog = q('#search'),
    name = t('문서 검색', 'Search docs')
  dialog.setAttribute('aria-label', name)
  dialog.innerHTML = `<div class="row"><input aria-label="${name}" placeholder="${name}" type="search" autofocus><button class="btn">Esc</button></div><div class="results"></div>`
  const input = q('#search input'),
    results = q('.results')
  const filter = () =>
    (results.innerHTML =
      [...pages, ...names.map((n) => ['playground/' + n, 'grid', n, n])]
        .filter((row) => row.join(' ').toLowerCase().includes(input.value.toLowerCase()))
        .map(([k, i, a, b]) => `<a href="#${k}">${icon(i)} ${t(a, b)}</a>`)
        .join('') || t('검색 결과 없음', 'No results'))
  input.oninput = filter
  filter()
  input.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault()
      results.querySelector('a')?.click()
    }
  }
  dialog.onclick = (e) => {
    if (e.target.closest('button,a')) dialog.close()
  }
  dialog.showModal()
}
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    search()
  }
  if (e.key === 'Escape' && !q('#shade').hidden) drawer(false)
})
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button')
  if (!b) return
  if (b.dataset.scale) {
    document.querySelectorAll('[data-scale]').forEach((n) => (n.ariaPressed = String(b === n)))
    document
      .querySelectorAll('[data-icon]')
      .forEach((el) => (el.querySelector('svg').outerHTML = icon(el.dataset.icon, b.dataset.scale)))
  }
  const copy =
    b.dataset.clip ??
    (b.dataset.copy
      ? q(b.dataset.copy).textContent
      : b.dataset.icon
        ? b.querySelector('svg').outerHTML
        : null)
  if (copy != null) {
    try {
      await navigator.clipboard.writeText(copy)
      q('#toast').textContent = t('복사했습니다', 'Copied')
    } catch {
      q('#toast').textContent = t('클립보드 접근이 차단되었습니다', 'Clipboard access blocked')
    }
    clearTimeout(timer)
    timer = setTimeout(() => (q('#toast').textContent = ''), 2100)
  }
})
matchMedia('(min-width:1020px)').onchange = () => drawer(false)
window.onhashchange = () => render(true)
render()
mount()
