# Changelog

All notable changes to dsh-skin-lab.

## 1.0.0 — 2026-08-25

Initial public release.

- Official token browser: full `--dsw-*` catalog (169 tokens) with Chinese
  role descriptions, module-usage tags, live effective values and search.
- Live try-on over `theme.overrideTokens` with per-token light/dark editing,
  effect preview cards and a 24-color sync-apply palette; the draft lives on
  the plugin fiber and survives settings-section switches.
- Durable SAVE (scheme-aware override layer), durable FREEZE (selectable
  themes), and JSON export for sharing with skin loaders.
- Seven spectrum presets (red/orange/amber/emerald/teal/sky/violet) with
  per-hue SVG backdrop scenes and night-sky dark variants.
- Custom backdrop upload (local image, auto-compressed to 1920px JPEG) with
  backdrop lock so preset switching never replaces the user's image.
- Settings persistence via the official `skin-lab` namespace; every durable
  state replays on boot.
