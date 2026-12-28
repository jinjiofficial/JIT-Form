import './build.mjs'
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
mkdirSync('release', { recursive: true })
cpSync('dist/downloads', 'release', { recursive: true })
for (const ext of ['json', 'ts', 'css']) cpSync('packages/tokens/tokens.' + ext, 'release/tokens.' + ext)
const list = readdirSync('release').filter((x) => /\.(zip|css|ts|json)$/.test(x))
writeFileSync(
  'release/SHA256SUMS.txt',
  list
    .map(
      (f) =>
        createHash('sha256')
          .update(readFileSync('release/' + f))
          .digest('hex') +
        '  ' +
        f,
    )
    .join('\n') + '\n',
)
