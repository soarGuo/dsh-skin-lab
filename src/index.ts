/**
 * Host half of the Skin Lab: declares the `skin-lab` settings namespace
 * (durable saved-override layers) so the browser half can persist schemes
 * across reloads. Everything visual still lives in the browser.
 * @module dsh-skin-lab
 */

import type { Context } from '@deepseek-ai/cordis'
import { installSettingsSection, settingsNamespace } from '@deepseek-ai/dsh-settings'
import z from 'schemastery'

/** Stable cordis plugin name (matches cordis.patch.yml insert id). */
export const name = 'ui-skin-lab'

/** No host services required — settings registration injects its own. */
export const inject: string[] = []

/** Settings namespace for durable saved overrides, owned by the Skin Lab. */
export const SKIN_LAB_NAMESPACE = settingsNamespace('skin-lab')

const overrideModeSchema = z.object({ light: z.string(), dark: z.string() })

const frozenThemeSchema = z.object({
  id: z.string(),
  colorScheme: z.string(),
  tokens: z.dict(z.string()),
})

/** Durable config shape: saved override layer + frozen themes + backdrop preset. */
export interface SkinLabConfig {
  overrides: Record<string, { light: string; dark: string }>
  themes: Array<{ id: string; colorScheme: string; tokens: Record<string, string> }>
  /** Preset id whose backdrop image is painted on the body ('' = none). */
  background: string
}

/** Durable Skin Lab state persisted in the `skin-lab` namespace. */
export const SkinLabConfigSchema = z.object({
  overrides: z.dict(overrideModeSchema).default({}),
  themes: z.array(frozenThemeSchema).default([]),
  background: z.string().default(''),
})

/**
 * Declare the namespace + schema so saved overrides persist and re-resolve
 * across reloads. The browser half binds the scope, applies the layer on
 * boot, and writes on save — the host side never renders anything.
 * @param ctx - cordis context.
 */
export function apply(ctx: Context): void {
  installSettingsSection(ctx, SKIN_LAB_NAMESPACE, SkinLabConfigSchema, { overrides: {}, themes: [], background: '' }, {
    setSource: () => { /* value lives in the scope; the browser half applies it */ },
    onChange: () => { /* the browser half re-applies on scope publish */ },
  })
}
