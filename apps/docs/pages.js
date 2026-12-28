import { icon, paths } from '../../packages/icons/index.js'
import { groups, component } from '../../packages/ui/index.js'
import { flatten, tokens } from '../../packages/tokens/source.js'
import { componentLab } from '../playground/components.js'
import { motionLab } from '../playground/motion.js'
import { showcase } from '../../examples/showcase.js'
import { exploded, tile } from './visuals.js'
export const repo = 'https://github.com/jinjiofficial/JIT-Form'
export const pages = [
  ['overview', 'home', '개요', 'Overview'],
  ['start', 'book', '시작하기', 'Getting Started'],
  ['philosophy', 'compass', '디자인 철학', 'Design Philosophy'],
  ['six', 'ruler', 'Rule of Six', 'Rule of Six'],
  ['color', 'color', '색상', 'Color'],
  ['type', 'type', '타이포그래피', 'Typography'],
  ['motion', 'motion', '모션', 'Motion'],
  ['icons', 'shapes', '아이콘', 'Iconography'],
  ['layout', 'layout', '레이아웃', 'Layout'],
  ['access', 'access', '접근성', 'Accessibility'],
  ['components', 'grid', '컴포넌트', 'Components'],
  ['playground', 'play', '플레이그라운드', 'Playground'],
  ['tokens', 'layers', '디자인 토큰', 'Design Tokens'],
  ['showcase', 'cube', '적용 사례', 'Showcase'],
  ['downloads', 'download', '다운로드', 'Downloads'],
  ['changes', 'history', '변경 기록', 'Changelog'],
]
const p = tokens.primitive
const principles = [
  [
    'Clarity',
    '제목과 주요 행동 하나로 목적을 드러냅니다.',
    'Use a clear heading and one primary action per view.',
  ],
  [
    'Geometry',
    '6을 기준으로 크기와 간격의 비례를 맞춥니다.',
    'Build proportions from multiples of six.',
  ],
  [
    'Precision',
    '글자 기준선과 아이콘의 시각적 중심을 맞춥니다.',
    'Align baselines and optical centers.',
  ],
  [
    'Restraint',
    '여백으로 구분할 수 있으면 테두리를 덜어 냅니다.',
    'Separate groups with space before adding borders.',
  ],
  [
    'Motion',
    '입력과 결과를 짧은 전환으로 연결합니다.',
    'Connect an input to its result with a brief transition.',
  ],
  [
    'Humanity',
    '확대, 가독성, 터치 영역을 수학적 규칙보다 우선합니다.',
    'Prioritize zoom, legibility and touch targets over strict geometry.',
  ],
]
export function content(id, t) {
  const link = (key, label, style = '') =>
    `<a class="btn ${style}" href="#${key}">${label} ${icon('arrow')}</a>`
  const intro = (ko, en) => `<p class="lead">${t(ko, en)}</p>`
  const rows = (values) =>
    `<div class="rules">${values.map(([k, a, b]) => `<div><strong>${k}</strong><span>${t(a, b)}</span></div>`).join('')}</div>`
  const download = (name, path) =>
    `<a class="btn" download href="./${path}">${icon('download')} ${name}</a>`
  const downloads = `<div class="row">${['json', 'css', 'ts'].map((ext) => download('tokens.' + ext, 'packages/tokens/tokens.' + ext)).join('')}</div>`
  const section = (a, b) => `<h2>${t(a, b)}</h2>`
  const scale = (o) =>
    `<div class="values">${Object.entries(o)
      .map(
        ([k, v]) =>
          `<button data-clip="${v}"><code>${k} · ${v}</code><span class="bar" style="width:${parseInt(v) / (v.endsWith('ms') ? 2 : 1)}px"></span></button>`,
      )
      .join('')}</div>`
  const color = () =>
    `<div class="swatches">${Object.entries(p.palette)
      .map(
        ([k, v]) =>
          `<button data-clip="${v}"><span style="background:${v}"></span>${k}<small>${v}</small></button>`,
      )
      .join('')}</div>` +
    section('역할별 색상 · 라이트 / 다크', 'Semantic colors · Light / Dark') +
    `<div class="values">${Object.keys(tokens.semantic.themes.light)
      .map(
        (k) =>
          `<div class="color-row"><code>${k}</code>${['light', 'dark']
            .map((mode) => {
              const val = tokens.semantic.themes[mode][k],
                hex = val.startsWith('{') ? p.palette[val.slice(9, -1)] : val
              return `<button data-clip="${hex}" data-theme="${mode}"><i style="background:${hex}"></i>${hex}</button>`
            })
            .join('')}</div>`,
      )
      .join('')}</div>`
  const types = () =>
    `<div class="types">${Object.entries(p.font)
      .filter(([, o]) => o.size)
      .map(
        ([k, o]) =>
          `<button data-clip="${o.size}"><span style="font-size:${o.size};font-weight:${o.weight};letter-spacing:${o.tracking};line-height:${o.line}">Aa 06</span><code>${k} · ${parseFloat(o.size) * 16}/${Math.round(parseFloat(o.size) * 16 * o.line)} · ${o.weight} · ${o.tracking}</code></button>`,
      )
      .join('')}</div>`
  switch (id) {
    case 'overview':
      return `<div class="hero">
 ${exploded()}
 <div class="hero-text"><div class="kicker">JIT STUDIO DESIGN SYSTEM</div>
 <h1>JIT FORM</h1>
 <div class="motto">DESIGN WITH INTENT.</div>
 <p>${t('6을 기준으로 설계한 JIT STUDIO의 디자인 시스템입니다.', 'A design system built on the Rule of Six by JIT STUDIO.')}</p>
 <div class="row">${link('start', t('시작하기', 'Get started'), 'start')}<a class="btn browse" href="#components">${t('컴포넌트 보기', 'Components')}</a></div></div></div>
 <div class="heading"><h2>${t('디자인 기초', 'Foundations')}</h2><a href="#six">Rule of Six ${icon('arrow', 16)}</a></div>
 <div class="tiles">${[
   ['color', 'JIT Color', '색상', 'Color'],
   ['type', 'JIT Sans', '타이포그래피', 'Typography'],
   ['motion', 'JIT Motion', '모션', 'Motion'],
 ]
   .map(
     ([k, n, a, b]) =>
       `<a href="#${k}"><div class="canvas">${tile(k)}</div><div class="caption"><strong>${n}</strong><span>${t(a, b)}</span>${icon('external')}</div></a>`,
   )
   .join('')}</div>
 <div class="heading"><h2>${t('컴포넌트', 'Components')}</h2><a href="#components">${t('전체 보기', 'View all')} ${icon('arrow', 16)}</a></div>
 <div class="samples">${[
   ['Primary Button', 'primary', '저장', 'Save'],
   ['Secondary Button', 'secondary', '편집', 'Edit'],
   ['Outline Button', '', '취소', 'Cancel'],
 ]
   .map(([n, k, a, b]) => `<a class="btn ${k}" href="#playground/${n}">${t(a, b)}</a>`)
   .join(
     '',
   )}<label><input type="checkbox" checked> ${t('동의', 'Agree')}</label><label><input type="checkbox" role="switch" aria-label="Switch" checked></label><input type="range" value="60" aria-label="Size"></div>
 ${section('제품 적용 사례', 'Application showcase')}${showcase(t)}`
    case 'start':
      return (
        intro('웹 프로젝트에 JIT UI를 적용합니다.', 'Add JIT UI to a web project.') +
        `<div class="row">${download('JIT UI · ZIP', 'downloads/jit-ui-0.1.0.zip')}${link('playground', t('예제 열기', 'Try it'))}</div>
 <p>${t('압축을 풀고 assets와 packages를 같은 위치에 둡니다. 아래 예제는 HTTP 서버에서 실행하세요.', 'Extract assets and packages side by side. Serve this example over HTTP.')}</p>
 <div class="snippet"><button class="btn" data-copy="#quick">${t('복사', 'Copy')}</button><pre id="quick">&lt;link rel="stylesheet" href="./packages/ui/ui.css"&gt;
&lt;main&gt;&lt;/main&gt;
&lt;script type="module"&gt;
 import {component, mount} from './packages/ui/index.js'
 document.querySelector('main').innerHTML =
   component('Toggle Switch', '${t('ko', 'en')}')
 mount()
&lt;/script&gt;</pre></div>
 <p>${t('플레이그라운드의 HTML을 붙여넣는 경우에도 ui.css를 연결하고 mount()를 한 번 호출하세요.', 'For copied HTML include ui.css and call mount() once.')}</p>`
      )
    case 'philosophy':
      return (
        intro(
          '모든 요소는 존재하는 이유가 있어야 합니다.',
          'Every element must have a reason to exist.',
        ) +
        '<h2>DESIGN WITH INTENT.</h2>' +
        rows(principles) +
        '<h2>JIT STUDIO</h2><p>BUILT WITH AI. INSPIRED BY HUMANITY.</p>'
      )
    case 'six':
      return (
        intro(
          '논리 단위 6을 기준으로 간격을 정합니다. 값은 클릭해 복사하세요.',
          'Space elements in six logical units. Click a value to copy it.',
        ) +
        rows([
          ['1 · 2 · 3', '기본 선 · 포커스 선 · 미세 조정', 'Hairline · focus · optical correction'],
          ['6 · 12 · 18', '기본 간격 · 내부 여백 · 아이콘', 'Gap · padding · icon'],
          ['24 · 36 · 48', '컨테이너 여백 · 컨트롤 · 터치', 'Inset · control · touch'],
          ['72 · 216', '주요 섹션 · 사이드바', 'Major sections · sidebar'],
        ]) +
        scale(p.space)
      )
    case 'color':
      return (
        intro(
          '무채색으로 위계를 만들고 시안은 선택, 진행, 주요 작업에 사용합니다.',
          'Build hierarchy with neutrals. Reserve cyan for selection, progress and primary actions.',
        ) + color()
      )
    case 'type':
      return (
        intro(
          'JIT SANS v0.1.0은 영문, 숫자, 기호 등 225개 코드 포인트를 지원합니다. 한글은 시스템 서체로 표시합니다.',
          'JIT SANS v0.1.0 maps 225 Latin, numeric and symbol code points. Korean uses system fonts.',
        ) +
        `<label>${t('문구 입력', 'Type specimen')} <input id="typeInput" value="JIT FORM 012345" maxlength="60"></label>
 <div class="tester">${[300, 400, 500, 600, 700, 900].map((w) => `<div><small>${w}</small> <span style="font-weight:${w}">JIT FORM 012345</span></div>`).join('')}</div>` +
        section('역할 · 크기/행간 · 굵기 · 자간', 'Role · size/leading · weight · tracking') +
        types() +
        rows([
          [
            '가 Aa',
            '한글과 영문은 기준선을 공유하고 문단은 본문 12, 제목 18만큼 띄웁니다.',
            'Share baselines. Use 12 after body paragraphs and 18 after headings.',
          ],
          [
            '0123',
            '표에는 고정폭 숫자, 코드에는 시스템 고정폭 서체를 사용합니다.',
            'Choose tabular figures in tables and system monospace for code.',
          ],
          [
            'Micro',
            '필수가 아닌 보조 정보에만 사용합니다.',
            'Only for nonessential supplemental information.',
          ],
        ])
      )
    case 'motion':
      return (
        intro(
          'MOTION WITH PURPOSE. 입력과 상태 변화를 연결합니다.',
          'MOTION WITH PURPOSE. Connect input with state changes.',
        ) +
        motionLab(t) +
        section('시간 토큰', 'Durations') +
        scale(p.duration) +
        rows([
          [
            'Responsive · Subtle',
            '누름은 60ms, 전환은 180ms로 표현합니다.',
            'Use 60 ms for press, 180 ms for transitions.',
          ],
          [
            'Consistent · Purposeful',
            '같은 상태 변화에는 같은 곡선을 사용합니다.',
            'Use the same curve for equivalent changes.',
          ],
          [
            'Interruptible · Accessible',
            '전환 중에도 입력을 받고 시스템의 움직임 감소 설정을 따릅니다.',
            'Accept input during transitions and respect OS motion preferences.',
          ],
        ])
      )
    case 'icons':
      return (
        intro(
          '18 × 18 그리드, 기본 획 1.5, 강조 획 2. 아이콘을 눌러 SVG를 복사하세요.',
          '18 × 18 grid, 1.5 stroke, 2 for emphasis. Select an icon to copy its SVG.',
        ) +
        `<div class="row">${[12, 18, 24, 36].map((n) => `<button class="btn" data-scale="${n}" aria-pressed="${n === 18}">${n} px</button>`).join('')}</div><div class="icons">${Object.keys(
          paths,
        )
          .map((n) => `<button data-icon="${n}">${icon(n)}<span>${n}</span></button>`)
          .join('')}</div>`
      )
    case 'layout':
      return (
        intro(
          '콘텐츠는 최대 1200px, 왼쪽 기준선과 12px 열 간격을 공유합니다.',
          'Align to a shared left edge with 12px gutters and a maximum content width of 1200px.',
        ) +
        [6, 12]
          .map(
            (n) =>
              `<div class="columns">${Array.from({ length: n }, (_, j) => '<span>' + (j + 1) + '</span>').join('')}</div>`,
          )
          .join('') +
        rows([
          [
            '< 720',
            '모바일 6열 · 여백 18 · 접이식 내비게이션',
            'Mobile · 6 columns · 18 inset · drawer',
          ],
          [
            '720–1019',
            '태블릿 6열 · 여백 24 · 접이식 내비게이션',
            'Tablet · 6 columns · 24 inset · drawer',
          ],
          [
            '≥ 1020',
            '데스크톱 12열 · 사이드바 216 · 여백 24 · 구역 간격 36',
            'Desktop · 12 columns · sidebar 216 · inset 24 · section gap 36',
          ],
          [
            '36 / 24',
            '앱 제목 표시줄 / 상태 표시줄. 운영체제의 창 제어 규격을 우선합니다.',
            'App title / status bar. Native window control sizes take priority.',
          ],
        ])
      )
    case 'access':
      return (
        intro(
          'WCAG 2.2 AA를 목표로 입력 방식과 환경에 따라 검토합니다.',
          'Review each input method and environment against the WCAG 2.2 AA target.',
        ) +
        rows([
          [
            'Tab / Shift + Tab',
            '시각적 순서에 따라 이동하고 2px 포커스 선을 표시합니다.',
            'Follow reading order and show a 2px focus ring.',
          ],
          [
            'Enter / Esc',
            '모달을 닫은 뒤 호출 요소로 포커스를 돌립니다.',
            'Return focus after dismissing a modal.',
          ],
          [
            '4.5 : 1',
            '일반 텍스트 기준입니다. 큰 글자와 컨트롤 경계는 3:1 이상을 목표로 합니다.',
            'Normal text target. Aim for 3:1 on large type and control outlines.',
          ],
          [
            '48 px',
            '터치 영역에 여유를 두고 오류에는 설명을 추가합니다.',
            'Provide roomy touch targets and describe errors in text.',
          ],
          [
            'Reduced Motion',
            '시스템 설정에 따라 이동과 확대를 제거합니다.',
            'Suppress movement and scaling on request.',
          ],
        ])
      )
    case 'components':
      return (
        intro(
          '49개 컴포넌트 중 하나를 선택해 동작과 코드를 확인하세요.',
          'Select one of 49 components to try its behavior and view the source.',
        ) +
        Object.entries(groups)
          .map(
            ([k, s]) =>
              `<h2>${k}</h2><div class="catalog">${s
                .split('|')
                .map(
                  (n) =>
                    `<section class="preview-item"><div class="mini" inert aria-hidden="true">${component(n, t('ko', 'en'))}</div><a href="#playground/${n}">${n} ${icon('external', 15)}</a></section>`,
                )
                .join('')}</div>`,
          )
          .join('')
      )
    case 'playground':
      return (
        intro(
          '예제를 직접 조작하고 설정에 맞는 HTML을 복사하세요.',
          'Interact with the example and copy the configured HTML.',
        ) +
        componentLab(t) +
        `<p>${link('start', t('설치 방법', 'Setup'))} ${link('motion', 'Motion Playground')}</p>`
      )
    case 'tokens':
      return (
        intro(
          '기본값에서 의미와 역할로 이어지는 세 단계의 토큰입니다. 항목을 눌러 값을 복사하세요.',
          'Tokens flow from primitives through semantics to components. Click a value to copy it.',
        ) +
        downloads +
        section('색상', 'Color') +
        color() +
        section('간격', 'Spacing') +
        scale(p.space) +
        section('모서리', 'Radius') +
        `<div class="row">${Object.values(p.radius)
          .map((r) => `<button class="radius" data-clip="${r}" style="border-radius:${r}">${r}</button>`)
          .join('')}</div>` +
        section('타이포그래피', 'Typography') +
        types() +
        section('시간', 'Durations') +
        scale(p.duration) +
        section('전체 토큰', 'All tokens') +
        `<div class="values">${flatten(tokens)
          .map(
            ([k, v]) =>
              `<button data-clip="${String(v).replaceAll('"', '&quot;')}"><code>${k}</code>${v}</button>`,
          )
          .join('')}</div>`
      )
    case 'showcase':
      return showcase(t)
    case 'downloads':
      return (
        intro('v0.1.0 · 소스 코드 MIT, 서체 SIL OFL 1.1', 'v0.1.0 · Source MIT, fonts SIL OFL 1.1') +
        downloads +
        `<h2>JIT FORM</h2><div class="row">${['jit-form', 'jit-ui', 'jit-icons', 'jit-tokens'].map((n) => download(n + ' · ZIP', 'downloads/' + n + '-0.1.0.zip')).join('')}</div>
 <p><a href="https://github.com/jinjiofficial/JIT-Sans/releases/tag/v0.1.0">JIT SANS v0.1.0 · TTF / OTF / WOFF2 ↗</a></p><a href="${repo}">GitHub ↗</a>`
      )
    case 'changes':
      return (
        '<h2>v0.1.0 · 2026-12-28</h2>' +
        intro(
          '첫 공개 버전입니다. 디자인 토큰, JIT SANS, 6가지 모션, 50개 SVG 아이콘, 49종의 웹 컴포넌트와 두 언어의 가이드를 제공합니다.',
          'First edition with tokens, JIT SANS, six motions, 50 SVG icons, 49 web components and bilingual guidelines.',
        )
      )
  }
}
