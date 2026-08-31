# Changelog

All notable changes to dsh-skin-lab.

## 1.0.3 — 2026-08-31

Adapt to the DeepSeek Harness 0.1.2 settings/client API.

- Migrate host-side settings registration to `ctx.settings.installSection`
  (the `installSettingsSection` / `settingsNamespace` exports were removed
  in DSH 0.1.2-alpha.2; the previous version fails to load there).
- The `skin-lab` namespace registers through the optional `settings`
  service, so the host half still loads in compositions without a settings
  provider.
- Client half: type imports move to `@deepseek-ai/cordis` (the
  `dsh-client-runtime` package is retired in 0.1.2); the `ctx.slots` seat
  now comes from `@deepseek-ai/dsh-client-ui-renderer`.
- `dsh.client.inject` now lists the 0.1.2 provider packages
  (`dsh-client-connection`, `dsh-api-remotes`, `dsh-client-ui-slots`,
  `dsh-client-ui-settings`, `dsh-client-ui-theme`) instead of the retired
  `dsh-client-runtime`.
- Update dev dependency ranges to `^0.1.2-alpha.2`.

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
