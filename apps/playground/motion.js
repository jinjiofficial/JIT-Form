import { frames, motionCSS } from '../../packages/motion/index.js'
import { tokens } from '../../packages/tokens/source.js'
const curves = tokens.primitive.easing
export function motionLab(t) {
  return `<section class="lab"><div class="lab-view">
 <style id="keyframes"></style>
 <div class="motion-space"><button class="btn primary" id="sample">${t('저장하기', 'Save changes')}</button></div>
 <div class="row"><button class="btn" id="play">▷ ${t('다시 재생', 'Replay')}</button>
 <label><input type="checkbox" id="reduce"> ${t('움직임 줄이기', 'Reduce motion')}</label></div></div>
 <div class="controls">
 <label>${t('효과', 'Effect')}<select id="effect">${Object.keys(frames)
   .map((k) => `<option value="${k}">${k[0].toUpperCase() + k.slice(1)}</option>`)
   .join('')}</select></label>
 <label>${t('시간', 'Duration')} <output id="ms"></output><input id="duration" type="range" min="0" max="900" step="60" value="180"></label>
 <label>${t('거리', 'Distance')} <output id="px"></output><input id="distance" type="range" min="6" max="72" step="6" value="12"></label>
 <label>Easing<select id="ease">${Object.keys(curves)
   .map((k) => `<option>${k}</option>`)
   .join('')}</select></label>
 <svg viewBox="-3 -3 156 66" height="78" aria-label="Easing" role="img"><path d="M0 0V60H150V0ZM0 60L150 0" stroke="var(--jf-color-strong)" fill="none" stroke-dasharray="3"/><path id="curve" fill="none" stroke="var(--jf-color-focus)" stroke-width="2"/></svg></div></section>
 <div class="snippet"><button class="btn" data-copy="#motionCode">${t('복사', 'Copy')}</button><pre id="motionCode"></pre></div>`
}
export function wireMotion(q) {
  const play = () => {
    const value = (id) => q('#' + id).value
    const n = value('effect'),
      d = value('distance'),
      ms = value('duration'),
      e = curves[value('ease')],
      reduce = q('#reduce').checked
    const button = q('#sample'),
      css = motionCSS(n, ms, d, e, reduce)
    q('#distance').disabled = !['selection', 'slide'].includes(n)
    q('#ms').value = ms + ' ms'
    q('#px').value = d + ' px'
    const [x, y, u, v] = e === 'linear' ? [0, 0, 1, 1] : e.slice(13, -1).split(',').map(Number)
    q('#curve').setAttribute('d', `M0 60C${150 * x} ${60 - 60 * y} ${150 * u} ${60 - 60 * v} 150 0`)
    q('#motionCode').textContent = q('#keyframes').textContent = css
    button.parentElement.dataset.reduce = reduce
    button.className = 'btn primary'
    void button.offsetWidth
    button.classList.add('jf-' + n)
  }
  q('.lab').oninput = play
  q('#play').onclick = q('#sample').onclick = play
  play()
}
