import './tokens.mjs'
import { cpSync, writeFileSync, mkdirSync, readFileSync, readdirSync, statSync, rmSync } from 'node:fs'
import { zipSync } from 'fflate'
import { icon, paths } from '../packages/icons/index.js'
rmSync('dist', { recursive: true, force: true })
mkdirSync('dist/downloads', { recursive: true })
for (const dir of ['index.html', 'apps', 'assets', 'examples', 'packages', 'LICENSE'])
  cpSync(dir, 'dist/' + dir, { recursive: true })
writeFileSync('dist/.nojekyll', '')
function files(dir) {
  const paths = statSync(dir).isFile()
    ? [dir]
    : readdirSync(dir, { recursive: true })
        .map((f) => dir + '/' + f)
        .filter((f) => statSync(f).isFile())
  return Object.fromEntries(paths.map((f) => [f.replaceAll('\\', '/'), readFileSync(f)]))
}
const basic = files('LICENSE'),
  tokens = files('packages/tokens')
const icons = {
  ...files('packages/icons'),
  ...Object.fromEntries(Object.keys(paths).map((n) => ['svg/' + n + '.svg', Buffer.from(icon(n))])),
}
const ui = { ...files('packages'), ...files('assets'), ...icons }
for (const [name, entries] of Object.entries({
  tokens,
  icons,
  ui,
  form: {
    ...ui,
    ...files('apps'),
    ...files('examples'),
    ...files('index.html'),
    ...files('scripts'),
    ...files('tests'),
    ...files('package.json'),
    ...files('package-lock.json'),
    ...files('.github'),
    ...files('.gitignore'),
    ...files('.gitattributes'),
    ...Object.assign(
      {},
      ...readdirSync('.')
        .filter((x) => x.endsWith('.md'))
        .map(files),
    ),
  },
}))
  writeFileSync(
    'dist/downloads/jit-' + name + '-0.1.0.zip',
    zipSync(
      Object.fromEntries(
        Object.entries({ ...basic, ...entries })
          .sort(([x], [y]) => (x < y ? -1 : 1))
          .map(([path, data]) => [
            path,
            path.endsWith('.woff2') ? data : Buffer.from(data.toString().replaceAll('\r\n', '\n')),
          ]),
      ),
      { mtime: new Date(2026, 11, 28) },
    ),
  )
// Keep a single CSS entry in the deployed guide. This also avoids nested-import URL resolution errors in audit tools.
const sheet = (path) => readFileSync(path, 'utf8').replace(/^@import .*$/gm, '')
writeFileSync(
  'dist/apps/docs/site.css',
  [
    'assets/fonts/fonts.css',
    'packages/tokens/tokens.css',
    'packages/motion/motion.css',
    'packages/ui/ui.css',
    'apps/docs/site.css',
  ]
    .map(sheet)
    .join('\n')
    .replaceAll('url("./JITSans', 'url("../../assets/fonts/JITSans'),
)
