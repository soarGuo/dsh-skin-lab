/**
 * Built-in style presets: the SPECTRUM series — red, orange, amber, emerald,
 * teal, sky, violet. One structural language (the one the Sky preset proved):
 * the whole UI bathed in the hue, hue-ink text instead of black, hue-tinted
 * borders and cloud shadows, a zenith sidebar one step deeper than the canvas,
 * and a NIGHT variant (deep hue-shade base + pale ink) instead of gray-black.
 * Each hue carries a natural metaphor (sunset rose, citrus, warm sun, jade,
 * celadon, sky, twilight) and state colors that keep their semantic hue
 * while blending into the theme.
 *
 * Applying a preset = saving it as the durable skin (scheme-aware {light,dark}
 * map), so it persists across reloads and follows the light/dark switch.
 */

import type { ThemeTokenOverrides } from '@deepseek-ai/dsh-client-ui-theme/client'

export interface SkinPreset {
  id: string
  label: string
  description: string
  overrides: ThemeTokenOverrides
  /** SVG backdrop (data URI) painted on the body while the preset is applied. */
  background: string
}

const mode = (light: string, dark: string): { light: string; dark: string } => ({ light, dark })

type PresetTokens = ThemeTokenOverrides

/** '#rrggbb' → 'rr, gg, bb' for rgba() composition. */
function hexToRgb(hex: string): string {
  const value = hex.replace('#', '')
  const full = value.length === 3 ? value.split('').map(c => c + c).join('') : value
  const num = parseInt(full, 16)
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`
}

/** Pack an SVG scene into a background-image data URI. */
function svgBackground(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

/** Vertical hue atmosphere with soft shapes — one scene per spectrum color. */
function atmosphere(top: string, mid: string, bottom: string, shapes: string): string {
  return svgBackground(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">`
    + `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">`
    + `<stop offset="0" stop-color="${top}"/><stop offset="0.55" stop-color="${mid}"/>`
    + `<stop offset="1" stop-color="${bottom}"/></linearGradient></defs>`
    + `<rect width="800" height="600" fill="url(#g)"/>${shapes}</svg>`,
  )
}

/* ------------------------------------------------------------------------ */
/* The spectrum builder: one hue spec → the full 90+ token surface.         */
/* ------------------------------------------------------------------------ */

interface SpectrumSpec {
  /** Light canvas (bg-base). */
  canvas: string
  /** Light nested surfaces (layer-2 / layer-3). */
  layer2: string
  layer3: string
  /** Light ink ladder (primary / secondary / tertiary / dimmed / caption / bluish). */
  ink: string
  inkSecondary: string
  inkTertiary: string
  inkDimmed: string
  inkCaption: string
  inkBluish: string
  /** Light accent (brand, buttons) + hover + rgb parts + soft fill. */
  accent: string
  accentHover: string
  accentRgb: string
  accentSoft: string
  /** Night surfaces (base → layer-3, deep hue shades). */
  nightBase: string
  nightLayer1: string
  nightLayer2: string
  nightLayer3: string
  /** Night ink ladder. */
  nightInk: string
  nightInkSecondary: string
  nightInkTertiary: string
  nightInkDimmed: string
  nightInkCaption: string
  /** Night accent (brightened hue). */
  nightAccent: string
  nightAccentHover: string
  nightAccentRgb: string
  nightAccentSoft: string
  /** Zenith sidebar (one step deeper than the canvas). */
  sidebar: string
  sidebarActive: string
  sidebarHover: string
  nightSidebar: string
  nightSidebarActive: string
  nightSidebarHover: string
  /** RGB parts for hue-tinted borders / shadows / scrollbars. */
  shadowRgb: string
  borderDarkRgb: string
  /** Toast / tooltip surfaces. */
  toastLight: string
  toastDark: string
  /** State colors (semantic hues, theme-tuned). */
  errorLight: string
  errorDark: string
  successLight: string
  successDark: string
  warnLight: string
  warnDark: string
  successTertiaryLight: string
  successTertiaryDark: string
  warnTertiaryLight: string
  warnTertiaryDark: string
}

function buildSpectrum(spec: SpectrumSpec): PresetTokens {
  const canvasRgb = hexToRgb(spec.canvas)
  const layer2Rgb = hexToRgb(spec.layer2)
  const layer3Rgb = hexToRgb(spec.layer3)
  const nightBaseRgb = hexToRgb(spec.nightBase)
  const nightLayer1Rgb = hexToRgb(spec.nightLayer1)
  const nightLayer2Rgb = hexToRgb(spec.nightLayer2)
  const nightLayer3Rgb = hexToRgb(spec.nightLayer3)
  return {
    // Backgrounds — translucent surfaces let the preset backdrop breathe through
    // (alpha tuned down so a custom backdrop stays vivid behind the panels)
    '--dsw-alias-bg-base': mode(`rgba(${canvasRgb}, 0.40)`, `rgba(${nightBaseRgb}, 0.55)`),
    '--dsw-alias-bg-layer-1': mode('rgba(255, 255, 255, 0.86)', `rgba(${nightLayer1Rgb}, 0.78)`),
    '--dsw-alias-bg-layer-2': mode(`rgba(${layer2Rgb}, 0.82)`, `rgba(${nightLayer2Rgb}, 0.74)`),
    '--dsw-alias-bg-layer-3': mode(`rgba(${layer3Rgb}, 0.78)`, `rgba(${nightLayer3Rgb}, 0.70)`),
    '--dsw-alias-bg-mask-1': mode(`rgba(${spec.shadowRgb}, 0.30)`, `rgba(${spec.shadowRgb}, 0.60)`),
    '--dsw-alias-bg-mask-2': mode(`rgba(${spec.shadowRgb}, 0.16)`, `rgba(${spec.shadowRgb}, 0.32)`),
    '--dsw-alias-bg-mask-3': mode(`rgba(${spec.shadowRgb}, 0.50)`, `rgba(${spec.shadowRgb}, 0.72)`),
    '--dsw-alias-bg-mask-photo': mode(`rgba(${spec.shadowRgb}, 0.88)`, `rgba(${spec.shadowRgb}, 0.90)`),
    '--dsw-alias-bg-mask-drop': mode('rgba(255, 255, 255, 0.78)', 'rgba(12, 18, 28, 0.78)'),
    '--dsw-alias-bg-module-platform': mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
    '--dsw-alias-bg-multi-select': mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
    '--dsw-alias-bg-overlay': mode('rgba(255, 255, 255, 0.96)', `rgba(${nightLayer1Rgb}, 0.94)`),
    '--dsw-alias-bg-skeleton': mode(`rgba(${spec.shadowRgb}, 0.08)`, `rgba(${spec.borderDarkRgb}, 0.10)`),
    // Borders — hue-tinted lines
    '--dsw-alias-border-inverted': mode('rgba(255, 255, 255, 0.24)', 'rgba(255, 255, 255, 0.24)'),
    '--dsw-alias-border-inverted2': mode('rgba(255, 255, 255, 0.16)', 'rgba(255, 255, 255, 0.16)'),
    '--dsw-alias-border-l1': mode(`rgba(${spec.shadowRgb}, 0.08)`, `rgba(${spec.borderDarkRgb}, 0.10)`),
    '--dsw-alias-border-l2': mode(`rgba(${spec.shadowRgb}, 0.14)`, `rgba(${spec.borderDarkRgb}, 0.16)`),
    '--dsw-alias-border-l2-darkmode-thin': mode(`rgba(${spec.shadowRgb}, 0.14)`, `rgba(${spec.borderDarkRgb}, 0.12)`),
    '--dsw-alias-border-l3': mode(`rgba(${spec.shadowRgb}, 0.20)`, `rgba(${spec.borderDarkRgb}, 0.24)`),
    '--dsw-alias-border-l4': mode(`rgba(${spec.shadowRgb}, 0.28)`, `rgba(${spec.borderDarkRgb}, 0.32)`),
    // Brand & buttons
    '--dsw-alias-brand-primary': mode(spec.accent, spec.nightAccent),
    '--dsw-alias-brand-primary-invert': mode('#ffffff', spec.nightBase),
    '--dsw-alias-brand-primary-new-colorprimary-new-color': mode(spec.accent, spec.nightAccent),
    '--dsw-alias-brand-text': mode(spec.accentHover, spec.nightAccent),
    '--dsw-alias-button-contrast-fill': mode(spec.ink, spec.nightInk),
    '--dsw-alias-button-elevated-fill': mode('rgba(255, 255, 255, 0.96)', `rgba(${nightLayer2Rgb}, 0.94)`),
    '--dsw-alias-button-floating-fill': mode('rgba(255, 255, 255, 0.96)', `rgba(${nightLayer3Rgb}, 0.94)`),
    '--dsw-alias-button-floating-hover': mode(`rgba(${layer2Rgb}, 0.96)`, `rgba(${nightLayer3Rgb}, 0.96)`),
    '--dsw-alias-button-ghost-active-border': mode(spec.accent, spec.nightAccent),
    '--dsw-alias-button-ghost-active-fill': mode(`rgba(${spec.accentRgb}, 0.12)`, `rgba(${spec.nightAccentRgb}, 0.18)`),
    '--dsw-alias-button-ghost-active-hover': mode(`rgba(${spec.accentRgb}, 0.07)`, `rgba(${spec.nightAccentRgb}, 0.10)`),
    '--dsw-alias-button-info-fill': mode(spec.accent, spec.accent),
    '--dsw-alias-button-info-hover': mode(spec.accentHover, spec.nightAccent),
    '--dsw-alias-button-primary-dimmed': mode(`rgba(${spec.accentRgb}, 0.12)`, `rgba(${spec.nightAccentRgb}, 0.18)`),
    '--dsw-alias-button-primary-fill': mode(spec.accent, spec.accent),
    '--dsw-alias-button-primary-hover': mode(spec.accentHover, spec.nightAccent),
    '--dsw-alias-button-tool-bar-fill': mode(`rgba(${spec.shadowRgb}, 0.14)`, `rgba(${spec.borderDarkRgb}, 0.20)`),
    '--dsw-alias-button-tool-bar-fill-invisible': mode(`rgba(${spec.shadowRgb}, 0.10)`, `rgba(${spec.borderDarkRgb}, 0.14)`),
    '--dsw-alias-button-tool-bar-hover': mode(`rgba(${spec.shadowRgb}, 0.20)`, `rgba(${spec.borderDarkRgb}, 0.28)`),
    // Interactive — hue-tinted hover
    '--dsw-alias-interactive-bg-active': mode(`rgba(${spec.accentRgb}, 0.12)`, `rgba(${spec.nightAccentRgb}, 0.14)`),
    '--dsw-alias-interactive-bg-hover': mode(`rgba(${spec.accentRgb}, 0.06)`, `rgba(${spec.nightAccentRgb}, 0.08)`),
    '--dsw-alias-interactive-bg-hover-accent': mode(`rgba(${spec.accentRgb}, 0.10)`, `rgba(${spec.nightAccentRgb}, 0.16)`),
    '--dsw-alias-interactive-bg-hover-danger': mode('rgba(244, 63, 94, 0.07)', 'rgba(251, 113, 133, 0.14)'),
    '--dsw-alias-interactive-bg-hover-solid': mode(`rgba(${layer2Rgb}, 0.96)`, `rgba(${nightLayer3Rgb}, 0.96)`),
    // Labels — hue ink ladder
    '--dsw-alias-label-caption': mode(spec.inkCaption, spec.nightInkCaption),
    '--dsw-alias-label-dimmed': mode(spec.inkDimmed, spec.nightInkDimmed),
    '--dsw-alias-label-primary': mode(spec.ink, spec.nightInk),
    '--dsw-alias-label-primary-bluish': mode(spec.inkBluish, spec.nightAccent),
    '--dsw-alias-label-primary-dimmed': mode(spec.inkSecondary, spec.nightInkSecondary),
    '--dsw-alias-label-primary-foreground': mode('#ffffff', spec.nightBase),
    '--dsw-alias-label-primary-inverted': mode('#ffffff', spec.nightLayer1),
    '--dsw-alias-label-secondary': mode(spec.inkSecondary, spec.nightInkSecondary),
    '--dsw-alias-label-tertiary': mode(spec.inkTertiary, spec.nightInkTertiary),
    // Markdown
    '--dsw-alias-markdown-citation': mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
    '--dsw-alias-markdown-code-block': mode(`rgba(${canvasRgb}, 0.90)`, `rgba(${nightLayer1Rgb}, 0.86)`),
    '--dsw-alias-markdown-code-block-banner': mode(`rgba(${layer3Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
    '--dsw-alias-markdown-code-segment-selected': mode('rgba(255, 255, 255, 0.96)', `rgba(${nightLayer3Rgb}, 0.94)`),
    '--dsw-alias-markdown-code-segment-unselected': mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
    '--dsw-alias-markdown-inline-code': mode(`rgba(${layer3Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
    '--dsw-alias-markdown-placeholder': mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
    '--dsw-alias-markdown-tag': mode(`rgba(${layer3Rgb}, 0.90)`, `rgba(${nightLayer3Rgb}, 0.94)`),
    // Scrollbars — hue-tinted
    '--dsw-alias-scrollbar-bg-l1': mode(`rgba(${spec.shadowRgb}, 0.22)`, `rgba(${spec.borderDarkRgb}, 0.18)`),
    '--dsw-alias-scrollbar-bg-l2': mode(`rgba(${spec.shadowRgb}, 0.26)`, `rgba(${spec.borderDarkRgb}, 0.20)`),
    '--dsw-alias-scrollbar-hover-l1': mode(`rgba(${spec.shadowRgb}, 0.40)`, `rgba(${spec.borderDarkRgb}, 0.34)`),
    '--dsw-alias-scrollbar-hover-l2': mode(`rgba(${spec.shadowRgb}, 0.44)`, `rgba(${spec.borderDarkRgb}, 0.36)`),
    // States — semantic hues, theme-tuned
    '--dsw-alias-state-business-primary': mode(spec.accent, spec.nightAccent),
    '--dsw-alias-state-business-tertiary': mode(spec.accentSoft, spec.nightAccentSoft),
    '--dsw-alias-state-error-primary': mode(spec.errorLight, spec.errorDark),
    '--dsw-alias-state-error-secondary': mode(spec.errorDark, spec.nightAccent),
    '--dsw-alias-state-success-primary': mode(spec.successLight, spec.successDark),
    '--dsw-alias-state-success-secondary': mode(spec.successDark, spec.nightAccent),
    '--dsw-alias-state-success-tertiary': mode(spec.successTertiaryLight, spec.successTertiaryDark),
    '--dsw-alias-state-warn-label': mode(spec.warnLight, spec.warnDark),
    '--dsw-alias-state-warn-primary': mode(spec.warnLight, spec.warnDark),
    '--dsw-alias-state-warn-secondary': mode(spec.warnDark, spec.nightAccent),
    '--dsw-alias-state-warn-tertiary': mode(spec.warnTertiaryLight, spec.warnTertiaryDark),
    // Toast & tooltip
    '--dsw-alias-toast-bg': mode(spec.toastLight, spec.toastDark),
    '--dsw-alias-tooltip-bg': mode(spec.toastLight, spec.toastDark),
    // Specific surfaces
    '--dsw-specific-bubble': mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer1Rgb}, 0.86)`),
    '--dsw-specific-bubble-highlight': mode(`rgba(${layer3Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
    '--dsw-specific-input-major': mode('rgba(255, 255, 255, 0.96)', `rgba(${nightLayer1Rgb}, 0.94)`),
    '--dsw-specific-login-input': mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
    '--dsw-specific-menu': mode('rgba(255, 255, 255, 0.96)', `rgba(${nightLayer2Rgb}, 0.94)`),
    '--dsw-specific-selector': mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
    // Sidebar is the zenith — one step deeper than the canvas (family signature)
    '--dsw-specific-sidebar-fill': mode(spec.sidebar, spec.nightSidebar),
    '--dsw-specific-sidebar-nav-item-active': mode(spec.sidebarActive, spec.nightSidebarActive),
    '--dsw-specific-sidebar-nav-item-active-accent': mode(spec.accent, spec.nightAccent),
    '--dsw-specific-sidebar-nav-item-hover': mode(spec.sidebarHover, spec.nightSidebarHover),
    '--dsw-specific-tip': mode(`rgba(${layer3Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
    // Shadows — hue cloud shadows
    '--dsw-shadow-lv1': mode(`0 2px 10px 0 rgba(${spec.shadowRgb}, 0.10)`, `0 2px 12px 0 rgba(${spec.shadowRgb}, 0.55)`),
    '--dsw-shadow-lv1-blur': mode(`0 6px 24px 0 rgba(${spec.shadowRgb}, 0.14)`, `0 6px 28px 0 rgba(${spec.shadowRgb}, 0.65)`),
    '--dsw-shadow-lv2': mode(
      `0 6px 24px 0 rgba(${spec.shadowRgb}, 0.14), 0 2px 8px 0 rgba(${spec.shadowRgb}, 0.08)`,
      `0 8px 32px 0 rgba(${spec.shadowRgb}, 0.65), 0 2px 8px 0 rgba(${spec.shadowRgb}, 0.45)`,
    ),
    '--dsw-shadow-lv3': mode(
      `0 12px 40px 0 rgba(${spec.shadowRgb}, 0.20), 0 4px 12px 0 rgba(${spec.shadowRgb}, 0.10)`,
      `0 16px 48px 0 rgba(${spec.shadowRgb}, 0.75), 0 4px 12px 0 rgba(${spec.shadowRgb}, 0.55)`,
    ),
    // Thinking gradient — the altitude fade (family signature)
    '--dsw-linear-gradient-think': mode(
      `linear-gradient(180deg, ${spec.canvas} 20.19%, rgba(255, 255, 255, 0) 100%)`,
      `linear-gradient(180deg, ${spec.nightLayer1} 20.19%, rgba(0, 0, 0, 0) 100%)`,
    ),
  }
}

/* ------------------------------------------------------------------------ */
/* Sky — the original, kept verbatim (proved by hand, loved by the user).   */
/* ------------------------------------------------------------------------ */

const sky: PresetTokens = {
  // Backgrounds — translucent so the sky backdrop breathes through
  // (alpha tuned down so a custom backdrop stays vivid behind the panels)
  '--dsw-alias-bg-base': mode('rgba(232, 242, 251, 0.40)', 'rgba(10, 22, 40, 0.55)'),
  '--dsw-alias-bg-layer-1': mode('rgba(255, 255, 255, 0.86)', 'rgba(16, 35, 61, 0.78)'),
  '--dsw-alias-bg-layer-2': mode('rgba(242, 248, 253, 0.82)', 'rgba(21, 46, 77, 0.74)'),
  '--dsw-alias-bg-layer-3': mode('rgba(228, 238, 248, 0.78)', 'rgba(26, 58, 97, 0.70)'),
  '--dsw-alias-bg-mask-1': mode('rgba(8, 28, 48, 0.30)', 'rgba(0, 8, 20, 0.60)'),
  '--dsw-alias-bg-mask-2': mode('rgba(8, 28, 48, 0.16)', 'rgba(0, 8, 20, 0.32)'),
  '--dsw-alias-bg-mask-3': mode('rgba(8, 28, 48, 0.50)', 'rgba(0, 8, 20, 0.72)'),
  '--dsw-alias-bg-mask-photo': mode('rgba(6, 20, 36, 0.88)', 'rgba(0, 6, 16, 0.90)'),
  '--dsw-alias-bg-mask-drop': mode('rgba(232, 242, 251, 0.78)', 'rgba(16, 35, 61, 0.78)'),
  '--dsw-alias-bg-module-platform': mode('rgba(238, 246, 252, 0.90)', 'rgba(21, 46, 77, 0.86)'),
  '--dsw-alias-bg-multi-select': mode('rgba(238, 246, 252, 0.90)', 'rgba(21, 46, 77, 0.86)'),
  '--dsw-alias-bg-overlay': mode('rgba(255, 255, 255, 0.96)', 'rgba(18, 41, 66, 0.94)'),
  '--dsw-alias-bg-skeleton': mode('rgba(14, 90, 160, 0.08)', 'rgba(148, 197, 255, 0.10)'),
  '--dsw-alias-border-inverted': mode('rgba(232, 242, 251, 0.24)', 'rgba(232, 242, 251, 0.24)'),
  '--dsw-alias-border-inverted2': mode('rgba(232, 242, 251, 0.16)', 'rgba(232, 242, 251, 0.16)'),
  '--dsw-alias-border-l1': mode('rgba(14, 90, 160, 0.08)', 'rgba(148, 197, 255, 0.10)'),
  '--dsw-alias-border-l2': mode('rgba(14, 90, 160, 0.14)', 'rgba(148, 197, 255, 0.16)'),
  '--dsw-alias-border-l2-darkmode-thin': mode('rgba(14, 90, 160, 0.14)', 'rgba(148, 197, 255, 0.12)'),
  '--dsw-alias-border-l3': mode('rgba(14, 90, 160, 0.20)', 'rgba(148, 197, 255, 0.24)'),
  '--dsw-alias-border-l4': mode('rgba(14, 90, 160, 0.28)', 'rgba(148, 197, 255, 0.32)'),
  '--dsw-alias-brand-primary': mode('#0ea5e9', '#38bdf8'),
  '--dsw-alias-brand-primary-invert': mode('#ffffff', '#081120'),
  '--dsw-alias-brand-primary-new-colorprimary-new-color': mode('#0ea5e9', '#38bdf8'),
  '--dsw-alias-brand-text': mode('#0284c7', '#38bdf8'),
  '--dsw-alias-button-contrast-fill': mode('#0b2a4a', '#e6f1fb'),
  '--dsw-alias-button-elevated-fill': mode('rgba(255, 255, 255, 0.96)', 'rgba(21, 46, 77, 0.94)'),
  '--dsw-alias-button-floating-fill': mode('rgba(255, 255, 255, 0.96)', 'rgba(26, 58, 97, 0.94)'),
  '--dsw-alias-button-floating-hover': mode('#eef6fc', '#21436e'),
  '--dsw-alias-button-ghost-active-border': mode('#0ea5e9', '#38bdf8'),
  '--dsw-alias-button-ghost-active-fill': mode('rgba(14, 165, 233, 0.12)', 'rgba(56, 189, 248, 0.18)'),
  '--dsw-alias-button-ghost-active-hover': mode('rgba(14, 165, 233, 0.07)', 'rgba(56, 189, 248, 0.10)'),
  '--dsw-alias-button-info-fill': mode('#0ea5e9', '#0ea5e9'),
  '--dsw-alias-button-info-hover': mode('#0284c7', '#38bdf8'),
  '--dsw-alias-button-primary-dimmed': mode('rgba(14, 165, 233, 0.12)', 'rgba(56, 189, 248, 0.18)'),
  '--dsw-alias-button-primary-fill': mode('#0ea5e9', '#0ea5e9'),
  '--dsw-alias-button-primary-hover': mode('#0284c7', '#38bdf8'),
  '--dsw-alias-button-tool-bar-fill': mode('rgba(14, 90, 160, 0.14)', 'rgba(148, 197, 255, 0.20)'),
  '--dsw-alias-button-tool-bar-fill-invisible': mode('rgba(14, 90, 160, 0.10)', 'rgba(148, 197, 255, 0.14)'),
  '--dsw-alias-button-tool-bar-hover': mode('rgba(14, 90, 160, 0.20)', 'rgba(148, 197, 255, 0.28)'),
  '--dsw-alias-interactive-bg-active': mode('rgba(14, 165, 233, 0.12)', 'rgba(56, 189, 248, 0.14)'),
  '--dsw-alias-interactive-bg-hover': mode('rgba(14, 165, 233, 0.06)', 'rgba(56, 189, 248, 0.08)'),
  '--dsw-alias-interactive-bg-hover-accent': mode('rgba(14, 165, 233, 0.10)', 'rgba(56, 189, 248, 0.16)'),
  '--dsw-alias-interactive-bg-hover-danger': mode('rgba(244, 63, 94, 0.07)', 'rgba(251, 113, 133, 0.14)'),
  '--dsw-alias-interactive-bg-hover-solid': mode('#eef6fc', '#21436e'),
  '--dsw-alias-label-caption': mode('#6b8aa8', '#6d8fae'),
  '--dsw-alias-label-dimmed': mode('#a9c4dc', '#3d5a78'),
  '--dsw-alias-label-primary': mode('#0b2a4a', '#e6f1fb'),
  '--dsw-alias-label-primary-bluish': mode('#0284c7', '#7dd3fc'),
  '--dsw-alias-label-primary-dimmed': mode('#1e3a5f', '#c3d9ec'),
  '--dsw-alias-label-primary-foreground': mode('#ffffff', '#081120'),
  '--dsw-alias-label-primary-inverted': mode('#ffffff', '#10233d'),
  '--dsw-alias-label-secondary': mode('#3d5a78', '#9db8d6'),
  '--dsw-alias-label-tertiary': mode('#54749a', '#7598ba'),
  '--dsw-alias-markdown-citation': mode('rgba(238, 246, 252, 0.90)', 'rgba(18, 41, 66, 0.86)'),
  '--dsw-alias-markdown-code-block': mode('rgba(240, 247, 253, 0.90)', 'rgba(14, 31, 54, 0.86)'),
  '--dsw-alias-markdown-code-block-banner': mode('#e4eef8', '#152e4d'),
  '--dsw-alias-markdown-code-segment-selected': mode('#ffffff', '#1a3a61'),
  '--dsw-alias-markdown-code-segment-unselected': mode('#eef6fc', '#152e4d'),
  '--dsw-alias-markdown-inline-code': mode('rgba(228, 238, 248, 0.90)', 'rgba(21, 46, 77, 0.86)'),
  '--dsw-alias-markdown-placeholder': mode('#eef6fc', '#152e4d'),
  '--dsw-alias-markdown-tag': mode('#e4eef8', '#1a3a61'),
  '--dsw-alias-scrollbar-bg-l1': mode('rgba(56, 132, 199, 0.22)', 'rgba(148, 197, 255, 0.18)'),
  '--dsw-alias-scrollbar-bg-l2': mode('rgba(56, 132, 199, 0.26)', 'rgba(148, 197, 255, 0.20)'),
  '--dsw-alias-scrollbar-hover-l1': mode('rgba(56, 132, 199, 0.40)', 'rgba(148, 197, 255, 0.34)'),
  '--dsw-alias-scrollbar-hover-l2': mode('rgba(56, 132, 199, 0.44)', 'rgba(148, 197, 255, 0.36)'),
  '--dsw-alias-state-business-primary': mode('#0ea5e9', '#38bdf8'),
  '--dsw-alias-state-business-tertiary': mode('#e0f2fe', '#12314e'),
  '--dsw-alias-state-error-primary': mode('#f43f5e', '#fb7185'),
  '--dsw-alias-state-error-secondary': mode('#fb7185', '#fda4af'),
  '--dsw-alias-state-success-primary': mode('#10b981', '#34d399'),
  '--dsw-alias-state-success-secondary': mode('#34d399', '#5eead4'),
  '--dsw-alias-state-success-tertiary': mode('#e6faf2', '#123a30'),
  '--dsw-alias-state-warn-label': mode('#b45309', '#fbbf24'),
  '--dsw-alias-state-warn-primary': mode('#f59e0b', '#fbbf24'),
  '--dsw-alias-state-warn-secondary': mode('#fbbf24', '#fcd34d'),
  '--dsw-alias-state-warn-tertiary': mode('#fef5e7', '#3a2f10'),
  '--dsw-alias-toast-bg': mode('#1e3a5f', '#152e4d'),
  '--dsw-alias-tooltip-bg': mode('#1e3a5f', '#152e4d'),
  '--dsw-specific-bubble': mode('rgba(238, 246, 252, 0.90)', 'rgba(18, 41, 66, 0.86)'),
  '--dsw-specific-bubble-highlight': mode('#e4eef8', '#152e4d'),
  '--dsw-specific-input-major': mode('rgba(255, 255, 255, 0.96)', 'rgba(16, 35, 61, 0.94)'),
  '--dsw-specific-login-input': mode('rgba(238, 246, 252, 0.90)', 'rgba(21, 46, 77, 0.86)'),
  '--dsw-specific-menu': mode('rgba(255, 255, 255, 0.96)', 'rgba(21, 46, 77, 0.94)'),
  '--dsw-specific-selector': mode('rgba(238, 246, 252, 0.90)', 'rgba(21, 46, 77, 0.86)'),
  '--dsw-specific-sidebar-fill': mode('#dfeefb', '#081120'),
  '--dsw-specific-sidebar-nav-item-active': mode('#cfe6f8', '#12294a'),
  '--dsw-specific-sidebar-nav-item-active-accent': mode('#0ea5e9', '#38bdf8'),
  '--dsw-specific-sidebar-nav-item-hover': mode('#d6e9f9', '#0e1f36'),
  '--dsw-specific-tip': mode('rgba(228, 238, 248, 0.90)', 'rgba(18, 41, 66, 0.86)'),
  '--dsw-shadow-lv1': mode('0 2px 10px 0 rgba(14, 60, 110, 0.10)', '0 2px 12px 0 rgba(0, 8, 20, 0.55)'),
  '--dsw-shadow-lv1-blur': mode('0 6px 24px 0 rgba(14, 60, 110, 0.14)', '0 6px 28px 0 rgba(0, 8, 20, 0.65)'),
  '--dsw-shadow-lv2': mode('0 6px 24px 0 rgba(14, 60, 110, 0.14), 0 2px 8px 0 rgba(14, 60, 110, 0.08)', '0 8px 32px 0 rgba(0, 8, 20, 0.65), 0 2px 8px 0 rgba(0, 8, 20, 0.45)'),
  '--dsw-shadow-lv3': mode('0 12px 40px 0 rgba(14, 60, 110, 0.20), 0 4px 12px 0 rgba(14, 60, 110, 0.10)', '0 16px 48px 0 rgba(0, 8, 20, 0.75), 0 4px 12px 0 rgba(0, 8, 20, 0.55)'),
  '--dsw-linear-gradient-think': mode(
    'linear-gradient(180deg, #dceefc 20.19%, rgba(220, 238, 252, 0) 100%)',
    'linear-gradient(180deg, #0e1f36 20.19%, rgba(14, 31, 54, 0) 100%)',
  ),
}

/* ------------------------------------------------------------------------ */
/* Backdrop scenes — one low-contrast atmosphere per hue.                   */
/* ------------------------------------------------------------------------ */

const BACKDROPS = {
  red: atmosphere('#7a0f24', '#e11d48', '#fda4af',
    '<ellipse cx="160" cy="470" rx="300" ry="70" fill="#fda4af" opacity="0.28"/>'
    + '<ellipse cx="600" cy="520" rx="360" ry="80" fill="#fb7185" opacity="0.22"/>'),
  orange: atmosphere('#7c2d12', '#ea580c', '#fdba74',
    '<circle cx="620" cy="150" r="110" fill="#fff7ed" opacity="0.55"/>'
    + '<ellipse cx="200" cy="500" rx="320" ry="70" fill="#fdba74" opacity="0.25"/>'),
  amber: atmosphere('#713f12', '#d97706', '#fde68a',
    '<circle cx="600" cy="170" r="130" fill="#fef3c7" opacity="0.5"/>'
    + '<rect x="0" y="470" width="800" height="130" fill="#fde68a" opacity="0.3"/>'),
  emerald: atmosphere('#064e3b', '#059669', '#a7f3d0',
    '<rect x="70" y="0" width="26" height="600" fill="#a7f3d0" opacity="0.14"/>'
    + '<rect x="200" y="0" width="40" height="600" fill="#a7f3d0" opacity="0.10"/>'
    + '<rect x="600" y="0" width="30" height="600" fill="#a7f3d0" opacity="0.12"/>'),
  teal: atmosphere('#134e4a', '#0d9488', '#99f6e4',
    '<path d="M0 430 Q 200 400 400 430 T 800 430 V 600 H 0 Z" fill="#99f6e4" opacity="0.18"/>'
    + '<path d="M0 490 Q 240 460 480 490 T 800 490 V 600 H 0 Z" fill="#99f6e4" opacity="0.14"/>'),
  sky: atmosphere('#0c4a6e', '#0ea5e9', '#e0f2fe',
    '<ellipse cx="200" cy="140" rx="150" ry="46" fill="#ffffff" opacity="0.5"/>'
    + '<ellipse cx="290" cy="160" rx="110" ry="34" fill="#ffffff" opacity="0.4"/>'
    + '<ellipse cx="640" cy="220" rx="170" ry="50" fill="#ffffff" opacity="0.35"/>'),
  violet: atmosphere('#4c1d95', '#7c3aed', '#ddd6fe',
    '<circle cx="120" cy="110" r="2.5" fill="#ffffff" opacity="0.8"/>'
    + '<circle cx="330" cy="70" r="2" fill="#ffffff" opacity="0.7"/>'
    + '<circle cx="540" cy="150" r="2.5" fill="#ffffff" opacity="0.75"/>'
    + '<circle cx="700" cy="90" r="2" fill="#ffffff" opacity="0.8"/>'
    + '<circle cx="240" cy="220" r="1.5" fill="#ffffff" opacity="0.6"/>'
    + '<circle cx="660" cy="280" r="1.5" fill="#ffffff" opacity="0.55"/>'),
} as const

/* ------------------------------------------------------------------------ */
/* The six new spectrum hues.                                               */
/* ------------------------------------------------------------------------ */

/** 红 · 绯霞 — sunset rose: lacquer red, deep crimson ink, rose night. */
const red = buildSpectrum({
  canvas: '#fdf0f1', layer2: '#fbe8ea', layer3: '#f7dde0',
  ink: '#3d0a14', inkSecondary: '#7f3b48', inkTertiary: '#99606c', inkDimmed: '#c9a6ae', inkCaption: '#a97f88', inkBluish: '#be123c',
  accent: '#e11d48', accentHover: '#be123c', accentRgb: '225, 29, 72', accentSoft: '#fde4e8',
  nightBase: '#1b0a0f', nightLayer1: '#251019', nightLayer2: '#2f1520', nightLayer3: '#3a1a26',
  nightInk: '#fde8ec', nightInkSecondary: '#d9a8b4', nightInkTertiary: '#b98a97', nightInkDimmed: '#5a2a33', nightInkCaption: '#7d4a55',
  nightAccent: '#fb7185', nightAccentHover: '#fda4af', nightAccentRgb: '251, 113, 133', nightAccentSoft: '#34111c',
  sidebar: '#fbe3e6', sidebarActive: '#f6d2d8', sidebarHover: '#f8dade',
  nightSidebar: '#130609', nightSidebarActive: '#2a121a', nightSidebarHover: '#1f0d13',
  shadowRgb: '61, 10, 20', borderDarkRgb: '253, 164, 175',
  toastLight: '#3d0a14', toastDark: '#2f1520',
  errorLight: '#e11d48', errorDark: '#fb7185',
  successLight: '#0f9d58', successDark: '#34d399',
  warnLight: '#d97706', warnDark: '#fbbf24',
  successTertiaryLight: '#e7f9f0', successTertiaryDark: '#123a28',
  warnTertiaryLight: '#fef5e7', warnTertiaryDark: '#3a2f10',
})

/** 橙 · 晨橘 — citrus sunrise: tangerine, burnt-orange ink, ember night. */
const orange = buildSpectrum({
  canvas: '#fdf2e6', layer2: '#fbead6', layer3: '#f8e0c4',
  ink: '#431407', inkSecondary: '#8a4b2b', inkTertiary: '#a3694a', inkDimmed: '#d2b49a', inkCaption: '#b3876d', inkBluish: '#c2410c',
  accent: '#ea580c', accentHover: '#c2410c', accentRgb: '234, 88, 12', accentSoft: '#fee9d6',
  nightBase: '#1c0f05', nightLayer1: '#261307', nightLayer2: '#301809', nightLayer3: '#3a1d0b',
  nightInk: '#fdeedd', nightInkSecondary: '#d8b296', nightInkTertiary: '#b89072', nightInkDimmed: '#5c2f14', nightInkCaption: '#7f4724',
  nightAccent: '#fb923c', nightAccentHover: '#fdba74', nightAccentRgb: '251, 146, 60', nightAccentSoft: '#33200e',
  sidebar: '#fbe3cd', sidebarActive: '#f7d4b2', sidebarHover: '#f9dcbe',
  nightSidebar: '#140a04', nightSidebarActive: '#2c1608', nightSidebarHover: '#201107',
  shadowRgb: '67, 20, 7', borderDarkRgb: '253, 186, 116',
  toastLight: '#431407', toastDark: '#301809',
  errorLight: '#dc2626', errorDark: '#f87171',
  successLight: '#16a34a', successDark: '#4ade80',
  warnLight: '#ea580c', warnDark: '#fb923c',
  successTertiaryLight: '#e7f9ef', successTertiaryDark: '#123a26',
  warnTertiaryLight: '#fdf0e2', warnTertiaryDark: '#3a250e',
})

/** 黄 · 暖阳 — warm sun: harvest gold, dark umber ink, candlelit night. */
const amber = buildSpectrum({
  canvas: '#fdf7e6', layer2: '#fbf0d2', layer3: '#f8e9bf',
  ink: '#42280a', inkSecondary: '#7c5a28', inkTertiary: '#97753f', inkDimmed: '#cdb685', inkCaption: '#ad9460', inkBluish: '#b45309',
  accent: '#d97706', accentHover: '#b45309', accentRgb: '217, 119, 6', accentSoft: '#fdf0d2',
  nightBase: '#1a1206', nightLayer1: '#241a09', nightLayer2: '#2e220c', nightLayer3: '#382a0f',
  nightInk: '#fdf3d7', nightInkSecondary: '#d6bc87', nightInkTertiary: '#b69c65', nightInkDimmed: '#59431c', nightInkCaption: '#7a612c',
  nightAccent: '#fbbf24', nightAccentHover: '#fcd34d', nightAccentRgb: '251, 191, 36', nightAccentSoft: '#332a10',
  sidebar: '#fbeed0', sidebarActive: '#f8e4b5', sidebarHover: '#fae9c2',
  nightSidebar: '#120c04', nightSidebarActive: '#2b1f0a', nightSidebarHover: '#1f1607',
  shadowRgb: '66, 40, 10', borderDarkRgb: '252, 211, 77',
  toastLight: '#42280a', toastDark: '#2e220c',
  errorLight: '#dc2626', errorDark: '#f87171',
  successLight: '#16a34a', successDark: '#4ade80',
  warnLight: '#b45309', warnDark: '#fbbf24',
  successTertiaryLight: '#e7f9ef', successTertiaryDark: '#123a26',
  warnTertiaryLight: '#fdf3de', warnTertiaryDark: '#3a2c0d',
})

/** 绿 · 翡翠 — jade: emerald, forest ink, midnight green. */
const emerald = buildSpectrum({
  canvas: '#ecfaf2', layer2: '#dcf5e7', layer3: '#ccefd9',
  ink: '#052e1d', inkSecondary: '#2f6b4f', inkTertiary: '#4b8267', inkDimmed: '#a3c8b4', inkCaption: '#82b398', inkBluish: '#047857',
  accent: '#059669', accentHover: '#047857', accentRgb: '5, 150, 105', accentSoft: '#dcf5e7',
  nightBase: '#07170e', nightLayer1: '#0a1f13', nightLayer2: '#0d2718', nightLayer3: '#102f1d',
  nightInk: '#e5f8ee', nightInkSecondary: '#a8d4bc', nightInkTertiary: '#87b89d', nightInkDimmed: '#27422f', nightInkCaption: '#3c5f46',
  nightAccent: '#34d399', nightAccentHover: '#5eead4', nightAccentRgb: '52, 211, 153', nightAccentSoft: '#0d2f20',
  sidebar: '#d9f2e4', sidebarActive: '#c4e9d4', sidebarHover: '#cfeedd',
  nightSidebar: '#050f09', nightSidebarActive: '#0c2416', nightSidebarHover: '#081a10',
  shadowRgb: '5, 46, 29', borderDarkRgb: '110, 231, 183',
  toastLight: '#052e1d', toastDark: '#0d2718',
  errorLight: '#dc2626', errorDark: '#f87171',
  successLight: '#059669', successDark: '#34d399',
  warnLight: '#d97706', warnDark: '#fbbf24',
  successTertiaryLight: '#ddf7e9', successTertiaryDark: '#0e3222',
  warnTertiaryLight: '#fdf3de', warnTertiaryDark: '#3a2c0d',
})

/** 青 · 青瓷 — celadon: teal glaze, deep teal ink, deep-water night. */
const teal = buildSpectrum({
  canvas: '#ecfaf8', layer2: '#d9f3f0', layer3: '#c6ece8',
  ink: '#042f2e', inkSecondary: '#2b6a66', inkTertiary: '#47847f', inkDimmed: '#a0c9c5', inkCaption: '#7fb0ab', inkBluish: '#0f766e',
  accent: '#0d9488', accentHover: '#0f766e', accentRgb: '13, 148, 136', accentSoft: '#d9f3f0',
  nightBase: '#06181a', nightLayer1: '#081f21', nightLayer2: '#0a2729', nightLayer3: '#0c2f31',
  nightInk: '#e2f7f4', nightInkSecondary: '#a5d6d1', nightInkTertiary: '#84bab4', nightInkDimmed: '#234a46', nightInkCaption: '#356b66',
  nightAccent: '#2dd4bf', nightAccentHover: '#5eead4', nightAccentRgb: '45, 212, 191', nightAccentSoft: '#0c302c',
  sidebar: '#d5f1ed', sidebarActive: '#c0e8e3', sidebarHover: '#cbece8',
  nightSidebar: '#041013', nightSidebarActive: '#0a2426', nightSidebarHover: '#071a1c',
  shadowRgb: '4, 47, 46', borderDarkRgb: '94, 234, 212',
  toastLight: '#042f2e', toastDark: '#0a2729',
  errorLight: '#dc2626', errorDark: '#f87171',
  successLight: '#0d9488', successDark: '#2dd4bf',
  warnLight: '#d97706', warnDark: '#fbbf24',
  successTertiaryLight: '#d8f5f1', successTertiaryDark: '#0c322e',
  warnTertiaryLight: '#fdf3de', warnTertiaryDark: '#3a2c0d',
})

/** 紫 · 暮紫 — twilight: violet dusk, deep violet ink, night-violet sky. */
const violet = buildSpectrum({
  canvas: '#f6f0fd', layer2: '#efe3fb', layer3: '#e8d6f8',
  ink: '#2e1065', inkSecondary: '#62439c', inkTertiary: '#7d62b0', inkDimmed: '#c2aede', inkCaption: '#a18cc9', inkBluish: '#6d28d9',
  accent: '#7c3aed', accentHover: '#6d28d9', accentRgb: '124, 58, 237', accentSoft: '#efe3fb',
  nightBase: '#140b26', nightLayer1: '#1b1030', nightLayer2: '#22153a', nightLayer3: '#291a44',
  nightInk: '#f1e8fd', nightInkSecondary: '#c4aedc', nightInkTertiary: '#a58cbe', nightInkDimmed: '#3a2a55', nightInkCaption: '#54436f',
  nightAccent: '#a78bfa', nightAccentHover: '#c4b5fd', nightAccentRgb: '167, 139, 250', nightAccentSoft: '#251540',
  sidebar: '#ece0fb', sidebarActive: '#dfccf7', sidebarHover: '#e5d6f9',
  nightSidebar: '#0e081b', nightSidebarActive: '#211240', nightSidebarHover: '#171028',
  shadowRgb: '46, 16, 101', borderDarkRgb: '196, 181, 253',
  toastLight: '#2e1065', toastDark: '#22153a',
  errorLight: '#dc2626', errorDark: '#f87171',
  successLight: '#16a34a', successDark: '#4ade80',
  warnLight: '#d97706', warnDark: '#fbbf24',
  successTertiaryLight: '#e7f9ef', successTertiaryDark: '#123a26',
  warnTertiaryLight: '#fdf3de', warnTertiaryDark: '#3a2c0d',
})

/** Built-in style presets, in spectral order. */
export const SKIN_PRESETS: readonly SkinPreset[] = [
  {
    id: 'red',
    label: '红 · 绯霞',
    description: '胭脂红全域浸染：晚霞画布、深绯墨文字、夜空暗色，错误红即主题色',
    overrides: red,
    background: BACKDROPS.red,
  },
  {
    id: 'orange',
    label: '橙 · 晨橘',
    description: '柑橘日出：暖橙画布、焦糖墨文字、余烬夜色，警告橙即主题色',
    overrides: orange,
    background: BACKDROPS.orange,
  },
  {
    id: 'amber',
    label: '黄 · 暖阳',
    description: '丰收金：奶油金画布、深褐墨文字、烛光夜色',
    overrides: amber,
    background: BACKDROPS.amber,
  },
  {
    id: 'emerald',
    label: '绿 · 翡翠',
    description: '翡翠竹林：青绿画布、森林墨文字、午夜绿夜色，成功绿即主题色',
    overrides: emerald,
    background: BACKDROPS.emerald,
  },
  {
    id: 'teal',
    label: '青 · 青瓷',
    description: '青瓷釉色：湖青画布、深潭墨文字、深水夜色',
    overrides: teal,
    background: BACKDROPS.teal,
  },
  {
    id: 'sky',
    label: '天空蓝',
    description: '全域浸蓝：亮色是晴空与云层（蓝白画布、深海蓝文字、蓝色边框云影），暗色是夜空（深藏蓝 + 月白），侧边栏如天顶更深一档',
    overrides: sky,
    background: BACKDROPS.sky,
  },
  {
    id: 'violet',
    label: '紫 · 暮紫',
    description: '暮色紫罗兰：薰衣草画布、深紫墨文字、夜紫天色',
    overrides: violet,
    background: BACKDROPS.violet,
  },
]
