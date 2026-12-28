# JIT FORM v0.1.0 · 2026-12-28

1. Foundation — public repository created. Verified each WOFF2 against the upstream v0.1.0 SHA256SUMS. Inspected OS/2 weights, name tables and 225 Unicode mappings per face. Three token formats generated from the same source.
2. Motion — six presets, editable curves and parameters, CSS copy and reduced-motion override.
3. Components — 49 examples in six groups and 50 SVGs. Keyboard event delegation, theme variants and copyable markup.
4. Documentation — 16 bilingual views, simulated product examples and standalone archives. Browser imports use .js to avoid .mjs MIME issues.
5. Validation — fixed search Enter propagation, WebKit modal focus restoration and nested CSS audit paths. Locked CI to Ubuntu 24.04 after the moving runner image failed Playwright dependency setup. Local Playwright runs passed on all three engines. Token checks cover 181 leaf values including aliases and both themes. See ACCESSIBILITY.md for exact scope.
6. Release — main is deployed by the validation workflow. Packaging produces the integrated source ZIP, UI, icon and token archives, three token formats and checksums. Verify the latest workflow, release tag and deployment at the links in README.

## Performance snapshot

One Windows headless Chromium run on the local server at 1366×920 measured first contentful paint at 76 ms, load event end at 64.4 ms and 130,736 encoded resource bytes excluding the HTML document. Network, cache and hardware vary. This is a local smoke measurement, not a field benchmark or a frame rate claim.

## Resume

Use Node 24.2+ and the locked dependencies. Rebuild before testing. Check the reports artifact and run the manual matrix in ACCESSIBILITY.md. Remaining extensions include native platform adapters, typed DTCG wrappers, hardware performance profiling and manual screen-reader audits. Update the release version and download names together for the next release.
