import { icon as i } from '../icons/index.js'
export const groups = {
  Actions:
    'Primary Button|Secondary Button|Outline Button|Ghost Button|Destructive Button|Icon Button|Split Button',
  Inputs:
    'Text Input|Password Input|Search Input|Textarea|Number Input|Checkbox|Radio Button|Toggle Switch|Slider|Select|Segmented Control',
  Navigation: 'Sidebar|Navigation Bar|Tabs|Breadcrumb|Pagination|Menu|Context Menu',
  Containers: 'Card|Panel|Divider|Accordion|Scroll Area|Toolbar|Status Bar|Window Title Bar',
  Feedback: 'Tooltip|Popover|Dialog|Modal|Toast|Alert|Progress Bar|Spinner|Skeleton|Empty State',
  'Data Display': 'Table|List|Badge|Avatar|Tree View|Key-Value Display',
}
export const names = Object.values(groups).flatMap((g) => g.split('|'))
export function component(name, lang = 'ko') {
  const t = (a, b) => (lang === 'ko' ? a : b)
  const b = (text, kind = '', action = 'notify', label = '') =>
    `<button type="button" class="btn ${kind}" data-action="${action}" ${label ? 'aria-label="' + label + '"' : ''}>${text}</button>`
  const save = t('저장', 'Save'),
    edit = t('편집', 'Edit'),
    cancel = t('취소', 'Cancel'),
    del = t('삭제', 'Delete'),
    more = t('더 보기', 'More'),
    file = 'JIT-Form.zip'
  const field = (label, type, value = '') =>
    `<label class="field">${label}<input type="${type}" value="${value}" autocomplete="off"></label>`
  const opt = [t('개요', 'Overview'), t('파일', 'Files'), t('설정', 'Settings')]
  const split = `<div class="floating" hidden>${b(edit, 'ghost')}${b(t('복제', 'Duplicate'), 'ghost')}</div>`
  const cluster = (labels, kind, role = 'group') =>
    `<div role="${role}" aria-label="${name}" class="choices ${kind}">${labels.map((v, j) => `<button type="button" data-action="choose" ${role === 'tablist' ? 'role="tab" tabindex="' + (j ? -1 : 0) + '" aria-selected' : 'aria-pressed'}="${!j}">${v}</button>`).join('')}</div>`
  const checkbox = (label, kind = '') =>
    `<label class="row"><input type="checkbox" ${kind === 'switch' ? 'role="switch"' : ''} checked> ${label}</label>`
  const heading = t('프로젝트', 'Project'),
    ok = t('완료', 'Done'),
    ready = t('준비됨', 'Ready')
  const items = ['JIT VAULT', 'JIT FORGE', 'JITOS']
  const list = items.map((x) => `<li>${i('folder')} ${x}</li>`).join('')
  const title = t('자동 저장', 'Auto save')

  const examples = {
    'Primary Button': b(save, 'primary'),
    'Secondary Button': b(edit, 'secondary'),
    'Outline Button': b(cancel),
    'Ghost Button': b(more, 'ghost'),
    'Destructive Button': b(del, 'danger'),
    'Icon Button': b(i('add'), '', 'notify', t('추가', 'Add')),
    'Split Button': `<div class="row split">${b(save, 'primary')}${b(i('chevron'), 'primary down', 'menu', more)}${split}</div>`,
    'Text Input': field(heading, 'text', 'JIT FORM'),
    'Password Input': `<div class="row">${field(t('예시 암호', 'Sample password'), 'password', 'sample-06')}${b(i('eye'), '', 'eye', t('암호 표시', 'Show password'))}</div>`,
    'Search Input': field(t('검색', 'Search'), 'search'),
    Textarea: `<label class="field">${t('설명', 'Description')}<textarea rows="3"></textarea></label>`,
    'Number Input': field(t('너비', 'Width'), 'number', '216'),
    Checkbox: checkbox(title),
    'Toggle Switch': checkbox(title, 'switch'),
    'Radio Button': `<fieldset><legend>${t('형식', 'Format')}</legend>${['SVG', 'PNG'].map((x, j) => `<label><input type="radio" name="format" ${j ? '' : 'checked'}> ${x}</label>`).join(' ')}</fieldset>`,
    Slider: field(t('크기', 'Size'), 'range', '60'),
    Select: `<label class="field">${heading}<select>${items.map((x) => '<option>' + x + '</option>').join('')}</select></label>`,
    'Segmented Control': cluster(['S', 'M', 'L'], 'seg'),
    Sidebar: cluster(opt, 'side'),
    'Navigation Bar': cluster(opt, 'navbar'),
    Tabs: cluster(opt, 'tabs', 'tablist') + '<div role="tabpanel">' + opt[0] + '</div>',
    Breadcrumb: `<nav aria-label="Breadcrumb" class="row"><a href="#overview">JIT FORM</a> ${i('chevron', 12)} <a href="#components">UI</a> ${i('chevron', 12)} <span aria-current="page">Tabs</span></nav>`,
    Pagination: cluster([1, 2, 3, 4], 'pages'),
    Menu: b(i('menu') + more, '', 'menu') + split,
    'Context Menu': b(file + ' ' + i('more'), 'context', 'menu') + split,
    Card: `<article class="panel"><strong>${heading}</strong><p>${file}</p>${b(i('edit') + edit)}</article>`,
    Panel: `<section class="panel"><strong>${opt[2]}</strong><hr>${checkbox(title, 'switch')}</section>`,
    Divider: `<div>${heading}<hr>${file}</div>`,
    Accordion: `<div>${b(heading + i('chevron'), '', 'expand')}<div class="fold" inert><div>${file}<br>v0.1.0</div></div></div>`,
    'Scroll Area': `<ul tabindex="0" aria-label="${heading}" class="scroll">${list.repeat(4)}</ul>`,
    Toolbar: `<div class="row" role="toolbar" aria-label="${edit}">${b(i('save'), 'ghost', 'notify', save)}${b(i('edit'), 'ghost', 'notify', edit)}${b(i('delete'), 'ghost', 'notify', del)}</div>`,
    'Status Bar': `<div role="status" class="status">${i('success', 12)} ${ready} · UTF-8 · Ln 6</div>`,
    'Window Title Bar': `<div class="window"><div class="row titlebar">JIT FORM ${['minimize', 'maximize', 'close'].map((x, j) => b(i(x, 12), 'ghost', x, [t('최소화', 'Minimize'), t('최대화', 'Maximize'), t('닫기', 'Close')][j])).join('')}</div><p>${ready}</p></div>${b(i('restore'), 'restore', 'restore', t('복원', 'Restore'))}`,
    Tooltip: `<div class="tip">${b(i('save'), '', 'notify', save)}<span role="tooltip">${save}</span></div>`,
    Popover:
      b(i('information') + more, '', 'menu') + `<div class="floating" hidden>JIT FORM<br>v0.1.0</div>`,
    Dialog:
      b(t('대화상자', 'Open dialog'), '', 'dialog') +
      `<dialog aria-label="${heading}">${field(heading, 'text', 'JIT FORM')}${b(ok, 'primary', 'dismiss')}</dialog>`,
    Modal:
      b(del, 'danger', 'modal') +
      `<dialog aria-label="${del}"><strong>${t('예시 파일을 삭제할까요?', 'Delete sample file?')}</strong><p>${file}</p><div class="row">${b(cancel, '', 'dismiss')}${b(del, 'danger', 'confirm')}</div></dialog>`,
    Toast: b(t('알림 표시', 'Show toast'), '', 'notify'),
    Alert: `<div class="row alert" role="alert">${i('warning')} ${t('저장 공간 부족', 'Low storage')}${b(i('close'), 'ghost', 'hide', t('닫기', 'Close'))}</div>`,
    'Progress Bar': `<div class="row"><progress max="100" value="36" aria-label="${heading}"></progress>${b(i('add'), '', 'progress', t('진행', 'Advance'))}</div>`,
    Spinner: `<span class="spin" role="status" aria-label="${t('로딩 중', 'Loading')}"></span>`,
    Skeleton: `<div class="skeleton" aria-busy="true" aria-label="Loading" role="status"></div>`,
    'Empty State': `<div class="empty">${i('folder', 36)}<p>${t('파일이 없습니다', 'No files')}</p>${b(i('add') + t('추가', 'Add'), '', 'create')}</div>`,
    Table: `<table><thead><tr><th>${b(heading + ' ↕', 'ghost', 'sort')}</th><th>KB</th></tr></thead><tbody>${items.map((x, j) => `<tr><td>${x}</td><td>${(j + 1) * 36}</td></tr>`).join('')}</tbody></table>`,
    List: '<ul>' + list + '</ul>',
    Badge: '<span class="badge">' + i('success', 12) + ready + '</span>',
    Avatar: '<span aria-label="JIT STUDIO" role="img" class="avatar">JS</span>',
    'Tree View': `<details open><summary>${heading}</summary><details><summary>JIT FORM</summary>${i('file')} tokens.json</details></details>`,
    'Key-Value Display': `<dl><dt>${heading}</dt><dd>JIT FORM</dd><dt>${t('버전', 'Version')}</dt><dd>v0.1.0</dd></dl>`,
  }
  if (!names.includes(name)) throw Error('Unknown example')
  return `<div class="jf" lang="${lang === 'ko' ? 'ko' : 'en'}">${examples[name]}<output aria-live="polite"></output></div>`
}
export function mount(root = document) {
  const ac = new AbortController()
  const on = (type, fn) => root.addEventListener(type, fn, { signal: ac.signal })

  const find = (el, s) => el.closest('.jf')?.querySelector(s)
  const close = (except) =>
    root.querySelectorAll('.jf .floating:not([hidden])').forEach((p) => {
      if (p !== except) {
        p.hidden = true
        p.previousElementSibling.setAttribute('aria-expanded', 'false')
      }
    })
  on('input', (e) => {
    const el = e.target
    if (el.matches('.jf input[type=search]')) {
      const value = el.value.trim().toUpperCase()
      const results = ['JIT VAULT', 'JIT FORGE', 'JITOS'].filter((n) => n.includes(value))
      find(el, 'output').textContent = value
        ? results.join(' · ') || (el.closest('.jf').lang === 'ko' ? '검색 결과 없음' : 'No results')
        : ''
    }
  })
  on('contextmenu', (e) => {
    const b = e.target.closest('.jf .context')
    if (b) {
      e.preventDefault()
      b.click()
    }
  })
  on('click', (e) => {
    const btn = e.target.closest('.jf [data-action]'),
      a = btn?.dataset.action
    const pop = a === 'menu' ? btn.nextElementSibling : null
    close(pop)
    if (!btn) return
    if (btn.closest('.floating')) btn.closest('.floating').previousElementSibling.focus()
    const q = (s) => find(btn, s),
      group = btn.parentElement,
      box = btn.closest('.jf'),
      out = q('output')
    const announce = () => {
      out.textContent = (box.lang === 'ko' ? '완료' : 'Done') + ' ✓'
      clearTimeout(out.timer)
      out.timer = setTimeout(() => (out.textContent = ''), 2200)
    }
    switch (a) {
      case 'menu':
        pop.hidden = !pop.hidden
        btn.setAttribute('aria-expanded', !pop.hidden)
        if (!pop.hidden) pop.querySelector('button')?.focus()
        break
      case 'eye': {
        const p = q('input')
        p.type = p.type === 'password' ? 'text' : 'password'
        btn.setAttribute('aria-pressed', p.type === 'text')
        btn.innerHTML = i(p.type === 'text' ? 'eye-off' : 'eye')
        break
      }
      case 'choose': {
        const tab = btn.role === 'tab'
        Array.from(group.children).forEach((x) => {
          x.setAttribute(tab ? 'aria-selected' : 'aria-pressed', x === btn)
          if (tab) x.tabIndex = x === btn ? 0 : -1
        })
        group.style.setProperty('--index', Array.from(group.children).indexOf(btn))
        if (tab) q('[role=tabpanel]').textContent = btn.textContent
        break
      }
      case 'expand': {
        const fold = q('.fold')
        fold.inert = !fold.inert
        btn.setAttribute('aria-expanded', !fold.inert)
        break
      }
      case 'modal':
        btn.focus()
        q('dialog').showModal()
        break
      case 'dialog':
        btn.focus()
        q('dialog').show()
        break
      case 'confirm':
        announce()
      case 'dismiss':
        q('dialog').close()
        break
      case 'progress': {
        const meter = q('progress')
        meter.value = meter.value === 100 ? 0 : Math.min(100, meter.value + 12)
        break
      }
      case 'hide':
        group.hidden = true
        break
      case 'close':
        q('.window').hidden = true
        break
      case 'minimize':
        q('p').hidden = !q('p').hidden
        break
      case 'maximize':
        q('.window').classList.toggle('big')
        break
      case 'restore':
        q('.window').hidden = false
        q('.titlebar').hidden = q('p').hidden = false
        q('.window').classList.remove('big')
        break
      case 'create':
        q('.empty').textContent = 'new.txt'
        break
      case 'sort': {
        const body = q('tbody'),
          h = q('th')
        const dir = h.ariaSort === 'ascending' ? -1 : 1
        h.ariaSort = dir === 1 ? 'ascending' : 'descending'
        body.append(
          ...Array.from(body.rows).sort(
            (a, b) => dir * a.cells[0].innerText.localeCompare(b.cells[0].innerText),
          ),
        )
        break
      }
      default:
        announce()
    }
  })
  on('keyup', (e) => e.target.closest('.jf button')?.classList.remove('pressed'))
  on('focusout', (e) => e.target.closest('.jf button')?.classList.remove('pressed'))
  on('keydown', (e) => {
    if (['Enter', ' '].includes(e.key)) e.target.closest('.jf button')?.classList.add('pressed')
    const el = e.target,
      group = el.closest('.jf .choices,.jf .floating,.jf [role=toolbar]')
    if (e.key === 'Escape' && el.closest('.jf')) {
      const p = find(el, '.floating')
      if (p) {
        close()
        p.previousElementSibling.focus()
      }
      find(el, 'dialog')?.close()
    }
    if (e.key === 'F10' && e.shiftKey && el.matches('.jf .context')) {
      e.preventDefault()
      el.click()
    }
    if (!group || !['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key))
      return
    e.preventDefault()
    const items = [...group.querySelectorAll('button')],
      count = items.length
    const next =
      items[
        e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? count - 1
            : (items.indexOf(el) + (/Right|Down/.test(e.key) ? 1 : -1) + count) % count
      ]
    next.focus()
    if (group.matches('.choices')) next.click()
  })
  root
    .querySelectorAll('.jf [data-action=expand],.jf [data-action=menu]')
    .forEach((x) => x.setAttribute('aria-expanded', 'false'))
  return () => ac.abort()
}
