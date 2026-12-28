export const frames = {
  fade: () => ['opacity:0', 'opacity:1'],
  slide: (d) => [`transform:translateY(${d}px);opacity:0`, 'transform:translateY(0);opacity:1'],
  scale: () => ['transform:scale(.96)', 'transform:scale(1)'],
  expand: () => ['transform:scaleY(0);transform-origin:top', 'transform:scaleY(1);transform-origin:top'],
  press: () => ['transform:scale(1)', 'transform:scale(.96)', 'transform:scale(1)'],
  selection: (d) => [`transform:translateX(-${d}px)`, 'transform:translateX(0)'],
}
export function motionCSS(name, ms = 180, d = 12, ease = 'cubic-bezier(.2,0,0,1)', reduce = false) {
  const list = frames[name](d),
    id = 'jf-' + name
  return `@keyframes ${id} {
${list.map((rule, i) => '  ' + (100 * i) / (list.length - 1) + '% { ' + rule + ' }').join('\n')}
}
.${id} { animation: ${id} ${reduce ? 0 : ms}ms ${ease} both; }
@media (prefers-reduced-motion: reduce) {
  .${id} { animation: none; }
}`
}
