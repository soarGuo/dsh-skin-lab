/**
 * Host half of the Skin Lab: declares the `skin-lab` settings namespace
 * (durable saved-override layers) so the browser half can persist schemes
 * across reloads. Everything visual still lives in the browser.
 * @module dsh-skin-lab
 */

import type { Context } from '@deepseek-ai/cordis'
// Type-only: pulls the settings service seat (ctx.settings) into the Context merge.
import type {} from '@deepseek-ai/dsh-settings'
import z from 'schemastery'

/** Stable cordis plugin name (matches cordis.patch.yml insert id). */
export const name = 'ui-skin-lab'

/** No host services required — settings registration injects its own. */
export const inject: string[] = []

/** Settings namespace for durable saved overrides, owned by the Skin Lab. */
export const SKIN_LAB_NAMESPACE = 'skin-lab'

const overrideModeSchema = z.object({ light: z.string(), dark: z.string() })

const frozenThemeSchema = z.object({
  id: z.string(),
  colorScheme: z.string(),
  tokens: z.dict(z.string()),
})

/** Durable config shape: saved override layer + frozen themes + backdrop state. */
export interface SkinLabConfig {
  overrides: Record<string, { light: string; dark: string }>
  themes: Array<{ id: string; colorScheme: string; tokens: Record<string, string> }>
  /** Currently painted backdrop (preset scene or the custom image). */
  background: string
  /** User-uploaded backdrop, kept independent of preset switching. */
  customBackdrop: string
  /** Lock: switching presets keeps the current backdrop instead of the preset's. */
  backdropLocked: boolean
}

/** Durable Skin Lab state persisted in the `skin-lab` namespace. */
export const SkinLabConfigSchema = z.object({
  overrides: z.dict(overrideModeSchema).default({}),
  themes: z.array(frozenThemeSchema).default([]),
  background: z.string().default(''),
  customBackdrop: z.string().default(''),
  backdropLocked: z.boolean().default(false),
})

/**
 * Declare the namespace + schema so saved overrides persist and re-resolve
 * across reloads. The browser half binds the scope, applies the layer on
 * boot, and writes on save — the host side never renders anything.
 * The settings service is optional (absent outside the file-backed web/CLI
 * compositions); `installSection` registers the schema with the composition
 * entry as the base layer and keeps the browser half in sync via setSource.
 * @param ctx - cordis context.
 */
export function apply(ctx: Context): void {
  ctx.inject(['settings'], (settingsCtx) => {
    settingsCtx.settings.installSection(settingsCtx, SKIN_LAB_NAMESPACE, SkinLabConfigSchema, {
      overrides: {}, themes: [], background: '', customBackdrop: '', backdropLocked: false,
    }, {
      setSource: () => { /* value lives in the scope; the browser half applies it */ },
      onChange: () => { /* the browser half re-applies on scope publish */ },
    })
  })
}
