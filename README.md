# JIT FORM · v0.1.0

**DESIGN WITH INTENT.** JIT STUDIO의 Rule of Six 기반 디자인 언어와 웹 참조 구현입니다. 한국어와 영어로 제공하며 런타임 의존성이 없습니다.

[가이드 / Guide](https://jinjiofficial.github.io/JIT-Form/) · [컴포넌트 / Components](https://jinjiofficial.github.io/JIT-Form/#components) · [Motion](https://jinjiofficial.github.io/JIT-Form/#motion) · [Release](https://github.com/jinjiofficial/JIT-Form/releases/tag/v0.1.0)

![JIT FORM 한국어 가이드](https://github.com/jinjiofficial/JIT-Form/releases/download/v0.1.0/overview.png)

## 빠른 시작

Node.js 24.2 이상과 npm을 사용합니다. 통합 ZIP을 풀거나 이 저장소를 복제한 후 루트에서 실행하세요.

```sh
npm ci
npm run build
npm start
```

[로컬 가이드](http://127.0.0.1:4173/JIT-Form/)를 엽니다. 직접 파일을 열면 브라우저의 모듈 제한으로 동작하지 않습니다. 수정 후 빌드를 다시 실행하고 새로고침하세요.

## JIT UI 설치

[UI ZIP](https://github.com/jinjiofficial/JIT-Form/releases/download/v0.1.0/jit-ui-0.1.0.zip)의 assets와 packages를 같은 디렉터리에 보관합니다. CSS에는 페이지 기본 스타일이 포함됩니다. 별도 샌드박스나 기존 전역 스타일과의 충돌 여부를 먼저 확인하세요.

```html
<link rel="stylesheet" href="./packages/ui/ui.css">
<div id="demo"></div>
<script type="module">
  import { component, mount } from './packages/ui/index.js'
  const demo = document.querySelector('#demo')
  demo.innerHTML = component('Toggle Switch', 'ko')
  const dispose = mount(document)
  // 앱 종료 시 dispose()로 위임된 이벤트를 해제합니다.
</script>
```

- `names`, `groups`에서 49종의 영문 식별자를 찾습니다. `component(name, 'ko' | 'en')`은 정해진 예시 HTML을 반환합니다. `mount`는 한 루트에 한 번 호출합니다. 제공되는 동작은 데모용이며 제품의 저장, 삭제, 인증 로직은 앱에서 연결합니다.
- `data-theme="dark"`를 최상위 요소에 설정합니다. `data-reduce="true"`는 해당 영역의 모션을 끕니다. 운영체제의 모션 감소 설정이 우선합니다.
- `packages/icons/index.js`의 `icon('home', 18)`은 SVG를 반환합니다. 아이콘 전용 버튼에는 이름을 제공하세요. 아이콘 ZIP에는 50개 개별 SVG가 있습니다.
- `packages/motion/index.js`의 `motionCSS('slide', 180, 12)`로 CSS를 생성합니다. 신뢰할 수 있는 토큰 값만 전달합니다.
- 색상 및 크기는 `packages/tokens/source.js`에서 편집합니다. `npm run build`가 JSON, TypeScript, CSS를 갱신합니다.

## Build & validation

```sh
npx playwright install chromium firefox webkit
npm test
npm run packaging
```

Run the build before testing. On Linux, use Playwright's `--with-deps` installer flag if system libraries are missing. The static site is in `dist/`. Packaging also writes four ZIPs, token files and SHA-256 checksums to `release/`. CI validates pull requests and publishes passing main builds to GitHub Pages. Branch-relative URLs and hash routes support the /JIT-Form/ prefix.

## Documents

[Principles](PHILOSOPHY.md) · [Design and token model](DESIGN_SPEC.md) · [Motion](MOTION_SPEC.md) · [Accessibility and test scope](ACCESSIBILITY.md) · [Progress](PROGRESS.md) · [Contributing](CONTRIBUTING.md) · [Changes](CHANGELOG.md)

Code and original interface icons © 2026 JIT STUDIO under [MIT](LICENSE). Unmodified [JIT SANS v0.1.0](https://github.com/jinjiofficial/JIT-Sans/releases/tag/v0.1.0) under [SIL OFL 1.1](assets/fonts/OFL.txt). See [Notices](NOTICES.md).

**JIT STUDIO** · BUILT WITH AI. INSPIRED BY HUMANITY.
