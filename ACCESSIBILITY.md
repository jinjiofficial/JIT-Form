# Accessibility · v0.1.0

The target is WCAG 2.2 AA. Automated tests cover only the conditions listed below. No conformance certification is claimed.

## Interaction

Use the skip link to reach main content. Ctrl/Cmd + K opens document search. Tab and Shift + Tab follow document order. Enter opens a search result. Escape dismisses menus and dialogs. Use arrow keys or Home and End within tab and segmented groups. Shift + F10 opens the context example. Modal dialogs use the browser focus boundary and explicitly focus the trigger before opening for WebKit. The inline dialog is nonmodal.

Retain visible names on forms and provide accessible names on icon controls. Keep destructive actions explicit. Focus rings use a 2-unit outline and 3-unit offset. Pair color with labels, symbols and selection state. The light and dark token tests check normal body and status text at 4.5:1 or better, strong control borders at 3:1, accent text in three states, and focus text over selection.

Use the reduced-motion OS setting to suppress animation. On coarse pointers the main navigation and standard controls expand toward 48 logical pixels. Forced colors restore native checkbox, radio and progress rendering. Match OS conventions when adapting to other platforms.

## Evidence and limits

- Chromium with axe-core 4.11.0 checked 16 Korean routes in light and dark, plus the 49 default English component previews, using applicable WCAG A and AA tags through 2.2. Zero violations surfaced in these scans.
- Chromium, Firefox and WebKit ran the search, language, keyboard, modal focus, motion, component rendering and product interaction suite. Chromium also tested 320, 390, 768 and 1024 CSS px layouts, local hash targets and download handling.
- A separate 320px Chromium touch emulation checked the mobile drawer and all 49 English previews for horizontal page overflow. A forced-colors smoke test checked keyboard toggling.
- Still needed for formal review: real assistive technologies on target hardware, manual contrast and focus checks in every state, touch ergonomics and zoom across operating systems. Forced colors emulation cannot verify every native palette. Automated scans do not cover every open popover, state or accent combination.

Run `npm test` after building. Reports and screenshots live in reports/.
