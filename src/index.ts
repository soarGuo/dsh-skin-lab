/**
 * Host half of the Skin Lab: declares the `ui-skin-lab` profile entry's config
 * schema (durable saved-override layers) so the browser half can persist
 * schemes across reloads. Everything visual still lives in the browser.
 *
 * DSH 0.1.7 owns configuration per Loader entry: the profile patch's `config`
 * block IS the durable layer, and the browser half reads/writes it through
 * `configForms.get(entryId)`. The removed `settings.installSection` /
 * `setSource` registration is therefore gone — exporting {@link Config} is what
 * makes the entry's fields addressable, and marking them volatile lets the
 * panel commit edits in place without remounting the plugin.
 * @module dsh-skin-lab
 */

import type { Context } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'

/** Stable cordis plugin name (matches cordis.patch.yml insert id). */
export const name = 'ui-skin-lab'

/** No host services required — the loader resolves config from this schema. */
export const inject: string[] = []

/**
 * Profile entry id owning the durable Skin Lab state. This is the namespace the
 * browser half passes to `configForms.get()` (0.1.7 keys settings by entry id,
 * not by a plugin-chosen namespace string).
 */
export const SKIN_LAB_ENTRY_ID = 'ui-skin-lab'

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

/**
 * Durable Skin Lab state, resolved by the loader from the profile entry.
 *
 * The whole object is volatile: the panel writes single fields from the browser
 * (`save`, `applyBackground`, `freezeTheme`, …) and each write must land in the
 * running reference without re-mounting the plugin.
 */
export const Config = z.object({
  overrides: z.dict(overrideModeSchema).default({}),
  themes: z.array(frozenThemeSchema).default([]),
  background: z.string().default(''),
  customBackdrop: z.string().default(''),
  backdropLocked: z.boolean().default(false),
}).volatile()

/**
 * Nothing to register on the host: 0.1.7 keeps this entry's config in the
 * profile patch, and the browser half owns every read and write.
 * @param _ctx - cordis context (unused; kept for the plugin seam).
 */
export function apply(_ctx: Context): void {
  // Intentionally empty — see the module comment.
}
