import { groups, names, component } from '../../packages/ui/index.js'
export const options = (arr) => arr.map((s) => `<option>${s}</option>`).join('')
export const componentLab = (
  t,
) => `<section class="lab"><div class="lab-view" id="preview"></div><div class="controls">
<label>${t('컴포넌트', 'Component')}<select id="kind">${Object.entries(groups)
  .map(([k, s]) => `<optgroup label="${k}">${options(s.split('|'))}</optgroup>`)
  .join('')}</select></label>
<div class="pair"><label>${t('크기', 'Size')}<select id="size">${options(['36', '30', '48'])}</select></label>
<label>${t('상태', 'State')}<select id="state">${options(['Default', 'Hover', 'Pressed', 'Focus', 'Selected', 'Disabled', 'Loading', 'Error'])}</select></label></div>
<div class="pair"><label>${t('테마', 'Theme')}<select id="mode">${options(['light', 'dark'])}</select></label>
<label>${t('강조색', 'Accent')}<select id="accent">${options(['Cyan', 'Mint', 'Amber'])}</select></label></div>
<label class="row"><input id="animate" type="checkbox" checked> ${t('애니메이션', 'Motion')}</label></div></section>
<p id="guide"></p><div class="snippet"><button class="btn" data-copy="#source">${t('복사', 'Copy')}</button><pre id="source"></pre></div>`
export function wireComponents(q, t, lang) {
  q('#mode').value = document.documentElement.dataset.theme
  let name = ''
  try {
    name = decodeURIComponent(location.hash.split('/')[1] || '')
  } catch {
    /* Ignore malformed fragment. */
  }
  if (names.includes(name)) q('#kind').value = name
  function show() {
    const kind = q('#kind').value,
      mode = q('#mode').value,
      accent = q('#accent').value,
      state = q('#state').value
    const preview = q('#preview')
    preview.dataset.theme = mode
    preview.innerHTML = component(kind, lang)
    const box = q('#preview .jf')
    box.dataset.theme = mode
    box.dataset.reduce = !q('#animate').checked
    const color = { Cyan: '#06B6D4', Mint: '#58D7AD', Amber: '#FFC451' }[accent]
    box.style.cssText = `--h:${q('#size').value}px;--brand:${color};--jf-color-accent-hover:color-mix(in srgb,${color},white 15%);--jf-color-accent-pressed:color-mix(in srgb,${color},black 10%);--active:color-mix(in srgb,${color},${mode === 'light' ? 'black 50%' : 'white 18%'});font-size:${{ 30: 0.8, 36: 0.875, 48: 1 }[q('#size').value]}rem`
    box
      .querySelectorAll('[data-action=expand],[data-action=menu]')
      .forEach((el) => el.setAttribute('aria-expanded', false))
    const first = box.querySelector('input,button,select,textarea,summary,a') || box.firstElementChild
    if (state === 'Disabled') box.inert = true
    if (state === 'Focus') first.classList.add('focused')
    if (state === 'Pressed') first.classList.add('pressed')
    if (state === 'Hover') first.dataset.state = 'hover'
    if (state === 'Selected') {
      const second = box.querySelector('.choices button:nth-child(2),fieldset label:last-child input')
      if (second) {
        second.click()
        if (second.type === 'radio') {
          first.removeAttribute('checked')
          second.setAttribute('checked', '')
        }
      } else if (first.matches('input[type=checkbox]')) first.checked = true
      else {
        first.style.background = 'var(--jf-color-selection)'
        first.style.color = 'var(--active)'
        first.classList.add('focused')
      }
    }
    if (state === 'Loading') {
      box.inert = true
      box.setAttribute('aria-busy', 'true')
      box.insertAdjacentHTML('beforeend', '<span class="spin"></span>')
    }
    if (state === 'Error') {
      first.setAttribute('aria-invalid', 'true')
      box.insertAdjacentHTML(
        'beforeend',
        `<span role="alert" style="color:var(--jf-color-error)">! ${t('입력을 확인하세요', 'Check the input')}</span>`,
      )
    }
    q('#source').textContent = box.outerHTML.replaceAll('><', '>\n<')
    const hint = /Tabs|Segmented|Pagination|Sidebar|Navigation|Radio/.test(kind)
      ? t('방향키로 선택을 이동합니다.', 'Change the selection with arrow keys.')
      : /Dialog|Modal|Menu|Split|Popover/.test(kind)
        ? t(
            'Enter로 열고 Esc로 닫습니다. 모달은 닫힐 때 호출 요소로 돌아갑니다.',
            'Open with Enter and dismiss with Escape. Modal focus returns to its trigger.',
          )
        : first.matches('input,button,summary,select,textarea,a')
          ? t(
              'Tab으로 이동합니다. 입력에는 레이블을, 아이콘 버튼에는 접근 가능한 이름을 제공합니다.',
              'Tab to the control. Label fields and provide accessible names for icon buttons.',
            )
          : t('읽기 순서와 텍스트 설명을 유지하세요.', 'Keep reading order and equivalent text intact.')
    q('#guide').textContent = t('접근성 · ', 'Accessibility · ') + hint
  }
  q('.controls').onchange = (e) => {
    if (e.target.id === 'kind')
      history.replaceState(null, '', '#playground/' + encodeURIComponent(e.target.value))
    show()
  }
  show()
}
