const repeat = (n, fn) => Array.from({ length: n }, (_, j) => fn(j)).join('')
export function exploded() {
  const layer = (j) => {
    const y = 104 + j * 32,
      cyan = j === 2,
      top = j === 0
    const color = cyan ? '#57EBFF' : top ? '#eee' : '#8d9297'
    return `<g transform="translate(240 ${y})">
 <path d="M-149 0 0 66 149 0v7L0 73-149 7Z" fill="url(#${cyan ? 'blueEdge' : 'edge'})" stroke="${color}" stroke-width=".6"/>
 <path d="M-149 0 0-66 149 0 0 66Z" fill="url(#${cyan ? 'aqua' : top ? 'top' : 'slate'})" stroke="${color}" stroke-width="1"/>
 <g transform="matrix(1 .44295 -1 .44295 0 -66)">
 ${
   top
     ? `<path d="${repeat(23, (k) => `M${((k + 1) * 149) / 24} 0v149M0 ${((k + 1) * 149) / 24}h149`)}" stroke="#e4f4ff" opacity=".42" stroke-width=".52"/>
 <path d="M74.5 0V149M0 74.5H149" stroke="white" stroke-width=".8"/>
 <path d="M6 6H143V143H6Z" fill="none" stroke="#fff" opacity=".6"/>
 ${[12, 137].map((x) => [12, 137].map((y) => `<circle cx="${x}" cy="${y}" r="1.8" fill="white"/>`).join('')).join('')}`
     : `<path d="${repeat(59, (k) => `M${((k + 1) * 149) / 60} 0v149`)}" stroke="${cyan ? '#a2f9ff' : '#ccc'}" opacity=".34" stroke-width=".52"/>`
 }
 </g></g>`
  }
  return `<svg class="plates" viewBox="0 0 480 384" aria-hidden="true">
 <defs>
 ${[
   ['edge', '#393d40', '#8e9398', '#26292b', '#111315'],
   ['blueEdge', '#00788f', '#12bad4', '#0486a1', '#056779'],
   ['top', '#acb2b6', '#686e72', '#484c50', '#27292c'],
   ['slate', '#55595d', '#333639', '#202224', '#3e4245'],
   ['aqua', '#06B6D4', '#4debff', '#06B6D4', '#0598b4'],
 ]
   .map(
     ([id, a, b, c, d]) =>
       `<linearGradient id="${id}" x2="1" y2="${id === 'top' ? '.45' : '0'}"><stop stop-color="${a}"/><stop offset=".499" stop-color="${b}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`,
   )
   .join('')}
 </defs>
 <g stroke="#83898e" fill="none" stroke-width=".7" opacity=".62">
 ${repeat(2, (j) => `<g transform="${j ? 'translate(480) scale(-1 1)' : ''}"><path d="M91 40V322M240 0V384M18 72l444 197M18 232l365 162M0 145 342-7" stroke-dasharray="3 4"/><path d="M91 104 20 135M91 271 20 302M91 104 240 38"/></g>`)}
 <path d="M36 129V295m-4-166h8m-8 166h8"/><path d="M397 43h12m-6-6v12M74 343h12m-6-6v12"/>
 </g>
 ${repeat(6, (k) => layer(5 - k))}
 <path d="M240 170v208M91 104v183M389 104v183" stroke="#bbb" stroke-dasharray="2 4" opacity=".6"/>
 ${repeat(6, (j) => `<g transform="translate(389 ${104 + 32 * j})" fill="${j === 2 ? '#38e5ff' : '#a5aaae'}"><circle r="2.2"/><rect x="9" y="-.4" width="22" height=".8"/><text x="39" y="4" font-family="monospace" font-size="11">0${j + 1}</text></g>`)}
 </svg>`
}
export function tile(id) {
  const visuals = {
    color: `<div class="palette">${['obsidian', 'graphite', 'silver', 'mist', 'ivory', 'cyan'].map((k) => `<span style="background:var(--jf-palette-${k})"></span>`).join('')}</div>`,
    type: `<div class="specimen">Aa</div>`,
    motion: `<svg viewBox="0 0 192 108" width="192" height="108" fill="none"><path d="M20 12V96H172V12ZM20 54H172M96 12V96" stroke="var(--jf-color-strong)" opacity=".4" stroke-dasharray="3 3"/><path d="M20 96 54 96M172 12 54 12" stroke="var(--muted)"/><path d="M20 96C54 96 54 12 172 12" stroke="currentColor" stroke-width="2.4"/><g fill="#06B6D4"><circle cx="20" cy="96" r="5"/><circle cx="172" cy="12" r="5"/></g></svg>`,
    icons: `<div class="icon-grid"></div>`,
  }
  return visuals[id]
}
