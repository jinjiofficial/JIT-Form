import { icon } from '../packages/icons/index.js'
export function showcase(t) {
  return `<div class="showcase">
 <div class="row">${['JIT VAULT', 'JIT FORGE', t('시스템 설정', 'System')].map((n, j) => `<button class="btn" aria-pressed="${j === 0}" data-demo="${j}">${n}</button>`).join('')}</div>
 <div class="window-demo">
 <div class="demo"><strong>${icon('lock')} JIT VAULT</strong><hr>
 <label>${t('예시 계정 검색', 'Search example accounts')} <input type="search" id="filter"></label>
 ${['studio.example', 'design.example', 'vault.example'].map((n, j) => `<div class="entry row">${icon('globe')} ${n} <code>••••••</code><button class="btn ghost" aria-label="${t('예시 암호 표시', 'Reveal example')} ${n}" aria-pressed="false" data-eye="${j}">${icon('eye')}</button></div>`).join('')}</div>
 <div class="demo" hidden><strong>${icon('cube')} JIT FORGE</strong><hr><div class="row"><label>${t('제품명', 'Product')} <input id="product" value="JIT Studio" maxlength="30"></label>
 <label>${t('대상', 'Target')} <select id="platform"><option>x64</option><option>ARM64</option></select></label></div>
 <p><code id="filename">JIT Studio-x64.exe</code></p><button class="btn primary" id="build">${t('빌드 시뮬레이션', 'Simulate build')}</button> <output id="built"></output></div>
 <div class="demo" hidden><strong>${icon('settings')} ${t('시스템 설정', 'System settings')}</strong><hr>
 <label class="row">${t('집중 모드', 'Focus mode')}<input type="checkbox" role="switch" id="quiet"></label>
 <p><label>${t('알림 음량', 'Alert volume')} <input id="volume" type="range" value="60"></label> <output id="level">60%</output></p></div>
 </div><p>${t('가상 데이터로 작동하며 변경 사항은 저장되지 않습니다.', 'These examples use fictitious data. Changes are temporary.')}</p></div>`
}
export function wireDemo(q, t) {
  const demos = document.querySelectorAll('.demo')
  document.querySelectorAll('[data-demo]').forEach(
    (b, j) =>
      (b.onclick = () => {
        demos.forEach((x, k) => {
          x.hidden = k !== j
          b.parentElement.children[k].setAttribute('aria-pressed', k === j)
        })
      }),
  )
  q('#filter').oninput = (e) =>
    document
      .querySelectorAll('.entry')
      .forEach((x) => (x.hidden = !x.textContent.includes(e.target.value.toLowerCase())))
  document.querySelectorAll('[data-eye]').forEach(
    (b) =>
      (b.onclick = () => {
        const reveal = b.ariaPressed === 'false'
        b.ariaPressed = String(reveal)
        b.previousElementSibling.textContent = reveal ? 'DEMO-0' + b.dataset.eye : '••••••'
        b.innerHTML = icon(reveal ? 'eye-off' : 'eye')
      }),
  )
  demos[1].oninput = () => {
    q('#filename').textContent = q('#product').value + '-' + q('#platform').value + '.exe'
    q('#built').value = ''
  }
  q('#build').onclick = () => (q('#built').value = t('시뮬레이션 완료 ✓', 'Simulation complete ✓'))
  demos[2].oninput = () => {
    q('#volume').disabled = q('#quiet').checked
    q('#level').value = q('#quiet').checked ? '0%' : q('#volume').value + '%'
  }
}
