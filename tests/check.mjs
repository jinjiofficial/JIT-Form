import { tokens, flatten, css } from '../packages/tokens/source.js'
import { names, component } from '../packages/ui/index.js'
import { paths } from '../packages/icons/index.js'
import assert from 'node:assert/strict'
import { readFileSync as read } from 'node:fs'
import { unzipSync } from 'fflate'
assert.deepEqual(JSON.parse(read('packages/tokens/tokens.json')), tokens)
assert.equal(css().trim(), read('packages/tokens/tokens.css', 'utf8').trim())
const leaves = flatten(tokens)
const vars = css()
for (const [, v] of leaves) assert.ok(v !== undefined && v !== '')
for (const [, key] of vars.matchAll(/var\((--jf-[\w-]+)\)/g)) assert.ok(vars.includes(key + ':'), key)
const lum = (h) =>
  h
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
    .reduce(
      (sum, v, j) =>
        sum + [0.2126, 0.7152, 0.0722][j] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4),
      0,
    )
for (const theme of Object.values(tokens.semantic.themes)) {
  const l = (k) =>
    lum(theme[k].startsWith('{') ? tokens.primitive.palette[theme[k].slice(9, -1)] : theme[k])
  const check = (a, b, min = 4.5) => {
    const x = l(a) + 0.05,
      y = l(b) + 0.05
    assert(Math.max(x / y, y / x) >= min, a + ' / ' + b)
  }
  for (const bg of ['background', 'surface', 'elevated']) {
    for (const fg of ['text', 'secondary', 'error', 'success', 'warning', 'information']) check(fg, bg)
    check('strong', bg, 3)
  }
  for (const a of ['accent', 'accent-hover', 'accent-pressed']) check('on-accent', a)
  check('focus', 'selection')
}
assert.equal(new Set(names).size, 49)
for (const n of names) assert(!component(n).includes('undefined'))
assert.equal(Object.keys(paths).length, 50)
for (const key of ['form', 'tokens', 'icons', 'ui']) {
  const f = unzipSync(read('dist/downloads/jit-' + key + '-0.1.0.zip'))
  assert(f.LICENSE)
  if (['form', 'ui'].includes(key)) assert(f['assets/fonts/OFL.txt'] && f['packages/ui/index.js'])
  if (key === 'icons') assert.equal(Object.keys(f).filter((k) => k.endsWith('.svg')).length, 50)
}
console.log(leaves.length, 'token values, contrast, aliases, components, icons and ZIPs passed')
