# Changelog

All notable changes to dsh-skin-lab.

## 1.0.4 — 2026-09-27

Migrate to the DeepSeek Harness 0.1.7 release window and satisfy the DSH
STORE fixed-source contract.

**DSH 0.1.7 API migration**

- Browser half: `settingsScope` was removed in 0.1.7. The lab now binds its
  Host entry's config form through `ctx.configForms.get('ui-skin-lab')`; that
  form's `getSnapshot()` / `subscribe()` / `set()` replace the removed
  binder's methods one-for-one. Previously the plugin never mounted at all,
  because an unsatisfied `inject` entry keeps a cordis plugin unloaded.
- Host half: `settings.installSection` was removed. The durable schema is now
  the exported `Config`, resolved by the loader from the profile entry, with
  the whole object volatile so panel writes land in the running reference
  without remounting the plugin.
- The durable namespace follows the **entry id** (`ui-skin-lab`), because
  0.1.7 keys settings by Loader entry. An existing `skin-lab:` settings
  section must be moved into that entry's `config` block.
- Boot replay adopts the current snapshot explicitly: `subscribe()` reports
  later changes only, so an already-saved skin is applied once at startup.

**Manifest**

- Declare `engines.node` and `dsh.compatibility` (`dsh`, per-release
  `dshReleases`, `profiles`).
- Ship **no runtime dependencies**: `schemastery` becomes the official
  `@deepseek-ai/schemastery` peer the DSH installation already provides.
- Replace the `prepare` lifecycle script (rejected by the fixed-source policy)
  with `prepublishOnly`.
- Move the maintenance tools to `docs/tools/` and drop the build-time
  `process.env` read, so the reviewed runtime surface carries no file,
  network, command, credential or native-artifact signal.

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
