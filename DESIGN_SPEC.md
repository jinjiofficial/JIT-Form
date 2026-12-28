# JIT FORM · Design specification

## Rule of Six

Use logical dimensions. CSS px, Windows DIP and device-independent Qt units map at the host's logical scale. Respect text scaling, OS-reserved chrome and optical corrections.

|Unit|Use|
|---|---|
|1 / 2 / 3|Border / focus / optical adjustment|
|6 / 12 / 18|Rhythm / control padding / icon or related block gap|
|24 / 30 / 36|Content inset / compact control / standard control and app title bar|
|42 / 48|Prominent action / touch target|
|60 / 72 / 96 / 120 / 144|Large rhythm, with 72 between major sections|
|216|Desktop sidebar|

Use radius 0 for flush edges, 3 for small chips, 6 for controls, 12 for panels, 18 for large containers. Round only for meaningful circular shapes. Use flat surfaces by default. Floating surfaces and dialogs have distinct shadow tokens.

A desktop app uses 12 columns with 12 gutters, 24 inset, 36 between sections, a 216 sidebar and 24 status bar. At 720–1019 use 6 columns and a drawer. Below 720 reduce the inset to 18 and stack previews. Align content left within 1200. The guide uses larger fluid outer margins and a 66px header (60 on mobile) for search, brand and language controls. These are website navigation, separate from app chrome.

## Typography

|Role|Size / leading|Weight|Tracking (em)|
|---|---|---|---|
|Hero|72 / 84|700|−.04|
|Display|48 / 60|700|−.035|
|H1|36 / 48|600|−.03|
|H2|24 / 36|600|−.02|
|H3|18 / 30|500|−.01|
|Large|16 / 24|400|0|
|Body|14 / 24|400|0|
|Caption|12 / 18|400|.01|
|Micro|10 / 12|500|.04|

Sizes assume a 16px root. Use rem and unitless leading. Reserve micro for redundant details. Headings use 18 after, body paragraphs 12. The large homepage wordmark relaxes tracking to −.012em to separate the JIT glyphs. Match Roman and Korean baselines. Use Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR or the available system UI for Hangul. Keep Korean words together where possible. Use lining, tabular figures for comparable values and system monospace for code.

JIT Sans v0.1.0 contains 225 mappings per static weight including printable ASCII, Latin-1 coverage, punctuation, currencies and mathematical symbols. Weights are 300, 400, 500, 600, 700 and 900. Use WOFF2 in browsers. TTF and CFF OTF are upstream desktop distributions. No synthetic weights or Hangul claims.

## Color, icon and product rules

Use neutrals for structure. Use accent with on-accent text for the primary action. Use focus on selection for active navigation. Never use bright cyan for body text on white. Pair success, warning, information and error with words or icons. A product can override accent, hover, pressed, focus and selection together after testing both modes. Dark surfaces use separate values by depth.

Draw icons on 18×18 with 1.5 strokes and 2 for emphasized paths. Render at 12, 18, 24 or 36. Center optically and use a larger hit area than the glyph. Add a name to the parent control. Decorative SVGs are hidden from accessibility APIs.

## Portable token contract

Source of truth is `packages/tokens/source.js`. The JSON and TypeScript exports share the following shape.

1. `primitive` has palette, space, size, radius, border, font, duration, easing, distance, elevation, opacity, breakpoint and z groups.
2. `semantic` contains gap, inset, section, focus, transition and themes. Choose light or dark first and expose its roles as `color`.
3. `component` contains control, panel, shell, icon and press. Resolve references after product overrides. Example chain: `component.control.fill` → `{color.accent}` → `{palette.cyan}` → `#06B6D4`.

Resolve a brace reference against the merged primitive, semantic, selected color and component groups. Reject cycles or missing names. CSS flattens the path using hyphens after `--jf-`. Font sizes are rem, tracking em, leading a multiplier, distances logical px, timing ms. Colors use sRGB hex, including trailing alpha. Native implementations should convert shadow and easing strings to platform objects. CSS breakpoints must be mirrored at build time in media queries. The compact alias form borrows DTCG reference syntax. The JSON omits DTCG typed value wrappers.

WinUI 3, WPF, Avalonia and Qt adapters remain future work. The six product principles are in PHILOSOPHY.md.
