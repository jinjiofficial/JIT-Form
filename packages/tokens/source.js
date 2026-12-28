// Logical px. Group names and references are portable, with no DOM dependency.
const from = (names, values) => Object.fromEntries(names.split(' ').map((key, i) => [key, values[i]]))
const scale = (values) => Object.fromEntries(values.map((n) => [n, n + 'px']))
const palette = from(
  'obsidian carbon graphite silver mist ivory cyan',
  '#080808 #181818 #363636 #888888 #D8D8D8 #F5F5F5 #06B6D4'.split(' '),
)
const spacing = scale([1, 2, 3, 6, 12, 18, 24, 30, 36, 42, 48, 60, 72, 96, 120, 144, 216])
const role = from(
  'hero display h1 h2 h3 large body caption micro',
  [
    [72, 84, 700, -0.04],
    [48, 60, 700, -0.035],
    [36, 48, 600, -0.03],
    [24, 36, 600, -0.02],
    [18, 30, 500, -0.01],
    [16, 24, 400, 0],
    [14, 24, 400, 0],
    [12, 18, 400, 0.01],
    [10, 12, 500, 0.04],
  ].map(([size, line, weight, tracking]) => ({
    size: size / 16 + 'rem',
    line: line / size,
    weight,
    tracking: tracking + 'em',
    paragraph: size >= 18 ? '18px' : '12px',
  })),
)
const primitive = {
  palette,
  space: spacing,
  size: scale([12, 18, 24, 30, 36, 42, 48, 60, 72, 96, 120, 144, 216]),
  radius: { ...scale([0, 3, 6, 12, 18]), round: '50%' },
  border: { default: '1px', strong: '2px', icon: '1.5px' },
  font: {
    sans: '"JIT Sans", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", system-ui, sans-serif',
    mono: 'ui-monospace, "Cascadia Mono", Consolas, monospace',
    ...role,
  },
  elevation: { flat: 'none', floating: '0 6px 24px #0002', modal: '0 18px 60px #0003' },
  opacity: { muted: 0.6, hidden: 0, full: 1 },
  duration: from(
    'instant micro fast standard moderate panel navigation',
    [0, 60, 120, 180, 240, 300, 360].map((v) => v + 'ms'),
  ),
  easing: {
    standard: 'cubic-bezier(.2,0,0,1)',
    enter: 'cubic-bezier(0,0,.2,1)',
    exit: 'cubic-bezier(.4,0,1,1)',
    continuous: 'linear',
  },
  distance: scale([6, 12, 18]),
  breakpoint: { tablet: '720px', desktop: '1020px', wide: '1440px' },
  z: { sticky: 10, drawer: 20, popover: 30, toast: 40 },
}
const colors =
  'background surface elevated hover pressed border strong text secondary disabled accent accent-hover accent-pressed focus success warning error information selection overlay on-accent'
const scheme = (s) =>
  from(
    colors,
    s.split(' ').map((x) => (x in palette ? '{palette.' + x + '}' : x)),
  )
const themes = {
  light: scheme(
    '#FFFFFF ivory #FFFFFF #ECEEEF #E1E4E6 #E3E5E7 #82868A carbon #595F65 #74777A cyan #16C6E1 #06A5BE #006D80 #137249 #885300 #BE2938 #215DB2 #DDF7FB #08080870 obsidian',
  ),
  dark: scheme(
    '#101112 #1B1C1E #242629 #2A2C30 #323539 #373A3E #888F95 ivory #B7BCC2 #989A9E cyan #36CDE5 #08A3BC #50DDF6 #70DCA6 #FAD17C #FF939E #91BFFD #123D47 #080808B8 obsidian',
  ),
}
const semantic = {
  gap: '{space.12}',
  inset: '{space.24}',
  section: '{space.36}',
  focus: { width: '{border.strong}', offset: '{space.3}' },
  transition: '{duration.standard}',
}
const component = {
  control: { height: '{size.36}', radius: '{radius.6}', pad: '{space.12}', fill: '{color.accent}' },
  panel: { radius: '{radius.12}', pad: '{space.24}' },
  shell: { sidebar: '{size.216}', title: '{size.36}', status: '{size.24}', width: '1200px' },
  icon: { size: '{size.18}', stroke: '{border.icon}' },
  press: { scale: 0.96 },
}
export const tokens = { primitive, semantic: { ...semantic, themes }, component }
export const flatten = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([key, v]) =>
    typeof v === 'object' ? flatten(v, prefix + key + '-') : [[prefix + key, v]],
  )
export function css() {
  const rules = (selector, o) =>
    selector +
    ' {\n' +
    flatten(o)
      .map(
        ([k, v]) =>
          '  --jf-' +
          k +
          ': ' +
          String(v).replace(/\{(.+)\}/, (_, path) => 'var(--jf-' + path.replaceAll('.', '-') + ')') +
          ';',
      )
      .join('\n') +
    '\n}\n'
  return (
    rules(':root', { ...primitive, ...semantic, ...component }) +
    Object.entries(themes)
      .map(([k, color]) =>
        rules((k === 'light' ? ':root, ' : '') + '[data-theme="' + k + '"]', {
          color,
          control: component.control,
        }),
      )
      .join('')
  )
}
