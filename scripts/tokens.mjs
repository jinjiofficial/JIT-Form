import { tokens, css } from '../packages/tokens/source.js'
import { writeFileSync } from 'node:fs'
const json = JSON.stringify(tokens, null, 2)
for (const [ext, data] of Object.entries({
  json,
  css: css(),
  ts:
    'export const tokens = ' +
    json +
    ' as const;\nexport type Theme = keyof typeof tokens.semantic.themes;',
}))
  writeFileSync('packages/tokens/tokens.' + ext, data + '\n')
