/**
 * Skin Studio controller: the browser-half bridge between the React panel and
 * the official theme service. Live try-on rides `theme.overrideTokens` layers
 * (reversible, stacked above the base palette); freezing rides
 * `theme.register`. Current effective values are read from computed styles —
 * the theme presenter projects every resolved snapshot onto `document.body`,
 * so getComputedStyle always answers the value actually rendering.
 */

import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import type { ThemeRuntime, ThemeSnapshot, ThemeTokenOverrides } from '@deepseek-ai/dsh-client-ui-theme/client'
import { TOKEN_CATALOG, type CatalogToken } from './token-catalog.generated.ts'

export interface StudioToken extends CatalogToken {
  /** Registered by a third-party theme or override layer (no shipped values). */
  dynamic?: boolean
}

export interface StudioController {
  /** Full catalog: shipped tokens first, dynamic registrations appended. */
  tokens: readonly StudioToken[]
  /** Current effective value of one token (resolved through the CSS cascade). */
  getCurrent(name: string): string
  /** Replace the whole try-on layer (null removes it, restoring shipped values). */
  applyOverrides(map: ThemeTokenOverrides | null): void
  /** Register the try-on result as a selectable theme; disposes the previous freeze. */
  freezeTheme(colorScheme: 'light' | 'dark', tokens: Record<string, string>): string
  /** Subscribe to theme/change (revision bumps, try-on recomposition). */
  subscribe(listener: () => void): () => void
  /** Live theme snapshot (active scheme for freezing). */
  snapshot(): ThemeSnapshot
}

/** Override-layer source for the try-on layer. */
export const TRIAL_SOURCE = 'skin-studio-trial'

/**
 * Build the controller for one plugin activation.
 * @param ctx - the client cordis context (theme service seat).
 */
export function createStudio(ctx: ClientContext): StudioController {
  const theme = ctx.get('theme') as ThemeRuntime | undefined
  if (theme === undefined) throw new Error('skin-studio: theme service is not running')

  const catalog = new Map<string, StudioToken>(TOKEN_CATALOG.map(token => [token.name, { ...token }]))
  for (const inspected of theme.exportInspectTokens()) {
    if (catalog.has(inspected.name)) continue
    catalog.set(inspected.name, {
      name: inspected.name,
      group: 'other',
      description: inspected.description || 'Theme token registered by the current Client composition.',
      light: '',
      dark: '',
      dynamic: true,
    })
  }
  const tokens = [...catalog.values()].sort((left, right) => left.name.localeCompare(right.name))

  let trialDisposer: (() => void) | undefined
  let frozenDisposer: (() => void) | undefined

  return {
    tokens,
    getCurrent(name: string): string {
      return getComputedStyle(document.body).getPropertyValue(name).trim()
    },
    applyOverrides(map: ThemeTokenOverrides | null): void {
      trialDisposer?.()
      trialDisposer = undefined
      if (map !== null && Object.keys(map).length > 0) {
        trialDisposer = theme.overrideTokens(TRIAL_SOURCE, map)
      }
    },
    freezeTheme(colorScheme: 'light' | 'dark', tokenMap: Record<string, string>): string {
      frozenDisposer?.()
      frozenDisposer = undefined
      const id = `skin-studio-${Date.now().toString(36)}`
      frozenDisposer = theme.register({ id, colorScheme, tokens: { ...tokenMap } })
      return id
    },
    subscribe(listener: () => void): () => void {
      return ctx.on('theme/change', listener)
    },
    snapshot(): ThemeSnapshot {
      return theme.getTheme()
    },
  }
}
