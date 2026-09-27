/**
 * Skin Lab controller: the browser-half bridge between the React panel and the
 * official theme service.
 *
 * Three stacked states, layered bottom-up (later layers win per token):
 *  - FROZEN themes  → `theme.register` selectable themes (per-scheme single
 *    values). Applied explicitly; durable in the `skin-lab` settings
 *    namespace and re-registered on every boot.
 *  - SAVED skin     → `theme.overrideTokens` layer (scheme-aware {light,dark}
 *    map). Always on once saved; durable and replayed on boot.
 *  - TRIAL          → the working draft. Lives on the PLUGIN fiber, not the
 *    panel component, so switching settings sections or closing the settings
 *    panel keeps it visible; "reset" or a page refresh clears it.
 *
 * The official Appearance row only offers light/dark/system, so frozen themes
 * are applied from this panel (applyTheme / resetTheme).
 */

import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type { ThemeRuntime, ThemeSnapshot, ThemeTokenOverrides } from '@deepseek-ai/dsh-client-ui-theme/client'
import { TOKEN_CATALOG, type CatalogToken } from './token-catalog.generated.ts'

/** Durable config shape for the `skin-lab` namespace (mirrors the Host schema). */
export interface SkinLabConfig {
  overrides: ThemeTokenOverrides
  themes: FrozenTheme[]
  /** Currently painted backdrop (preset scene or the custom image). */
  background: string
  /** User-uploaded backdrop, kept independent of preset switching. */
  customBackdrop: string
  /** Lock: switching presets keeps the current backdrop instead of the preset's. */
  backdropLocked: boolean
}

/** One frozen (registered) selectable theme. */
export interface FrozenTheme {
  id: string
  colorScheme: 'light' | 'dark'
  tokens: Record<string, string>
}

/** The Host profile entry id owning the durable config (mirrors src/index.ts). */
const SKIN_LAB_ENTRY_ID = 'ui-skin-lab'

export interface StudioToken extends CatalogToken {
  /** Registered by a third-party theme or override layer (no shipped values). */
  dynamic?: boolean
}

export interface StudioController {
  /** Full catalog: shipped tokens first, dynamic registrations appended. */
  tokens: readonly StudioToken[]
  /** Current effective value of one token (resolved through the CSS cascade). */
  getCurrent(name: string): string
  /** The working draft (trial layer), empty when clean. */
  getTrial(): ThemeTokenOverrides
  /** Replace the whole draft and re-apply its layer. */
  setTrial(map: ThemeTokenOverrides): void
  /** Clear the draft (restores saved + shipped look). */
  resetTrial(): void
  /** Subscribe to draft changes. */
  subscribeTrial(listener: () => void): () => void
  /** The durable saved layer (empty when nothing saved yet). */
  getSaved(): ThemeTokenOverrides
  /** Persist the map as the saved skin; applied immediately and on every boot. */
  save(map: ThemeTokenOverrides): Promise<void>
  /** Remove the saved skin and restore the shipped look. */
  clearSaved(): Promise<void>
  /** Paint a preset backdrop on the body (durable; '' removes it). */
  applyBackground(image: string): Promise<void>
  /** The currently painted backdrop image ('' = none). */
  getBackground(): string
  /** Whether preset switching keeps the current backdrop (lock). */
  getBackdropLocked(): boolean
  /** Toggle the backdrop lock (durable). */
  setBackdropLocked(locked: boolean): Promise<void>
  /** Store a user-uploaded backdrop: paints it, persists it AND turns the lock on. */
  setCustomBackdrop(image: string): Promise<void>
  /** The frozen selectable themes (durable, re-registered on boot). */
  getThemes(): readonly FrozenTheme[]
  /** Freeze the draft as a durable selectable theme. */
  freezeTheme(colorScheme: 'light' | 'dark', tokens: Record<string, string>): Promise<string>
  /** Remove one frozen theme (disposes its registration and the stored row). */
  removeTheme(id: string): Promise<void>
  /** Switch the theme preference to a frozen theme id. */
  applyTheme(id: string): void
  /** Switch the theme preference back to `system`. */
  resetTheme(): void
  /** Subscribe to theme/change (revision bumps, layer recomposition). */
  subscribe(listener: () => void): () => void
  /** Subscribe to durable-state changes (save / clear / freeze / remove / boot replay). */
  subscribeSaved(listener: () => void): () => void
  /** Live theme snapshot (active scheme for freezing). */
  snapshot(): ThemeSnapshot
}

/** Override-layer sources: saved sits under trial, later layers win per token. */
export const TRIAL_SOURCE = 'skin-lab-trial'
export const SAVED_SOURCE = 'skin-lab-saved'

/**
 * Build the controller for one plugin activation.
 * @param ctx - the client cordis context (theme + settingsScope seats).
 */
export function createStudio(ctx: ClientContext): StudioController {
  const theme = ctx.get('theme') as ThemeRuntime | undefined
  if (theme === undefined) throw new Error('skin-lab: theme service is not running')

  const catalog = new Map<string, StudioToken>(TOKEN_CATALOG.map(token => [token.name, { ...token }]))
  for (const inspected of theme.exportInspectTokens()) {
    if (catalog.has(inspected.name)) continue
    catalog.set(inspected.name, {
      name: inspected.name,
      group: 'other',
      description: inspected.description || 'Theme token registered by the current Client composition.',
      zh: '动态注册 token（当前组合贡献）',
      usedBy: [],
      light: '',
      dark: '',
      dynamic: true,
    })
  }
  const tokens = [...catalog.values()].sort((left, right) => left.name.localeCompare(right.name))

  let trial: ThemeTokenOverrides = {}
  let trialDisposer: (() => void) | undefined
  let savedDisposer: (() => void) | undefined
  let saved: ThemeTokenOverrides = {}
  let background = ''
  let customBackdrop = ''
  let backdropLocked = false
  let frozen: FrozenTheme[] = []
  const frozenDisposers = new Map<string, () => void>()
  const trialListeners = new Set<() => void>()
  const durableListeners = new Set<() => void>()

  const notify = (listeners: Set<() => void>): void => {
    for (const listener of listeners) listener()
  }

  const applyTrialLayer = (): void => {
    trialDisposer?.()
    trialDisposer = undefined
    if (Object.keys(trial).length > 0) {
      trialDisposer = theme.overrideTokens(TRIAL_SOURCE, trial)
    }
  }
  // Trial layer lives on the PLUGIN fiber: section switches and settings
  // close keep it visible; plugin unload (page gone) tears it down.
  ctx.effect(() => () => { trialDisposer?.() }, 'skin-lab: trial layer')

  const applySavedLayer = (map: ThemeTokenOverrides): void => {
    savedDisposer?.()
    savedDisposer = undefined
    if (Object.keys(map).length > 0) {
      savedDisposer = theme.overrideTokens(SAVED_SOURCE, map)
    }
  }

  /** Register one frozen theme; duplicate ids dispose the previous occupant. */
  const registerFrozen = (entry: FrozenTheme): void => {
    frozenDisposers.get(entry.id)?.()
    frozenDisposers.set(entry.id, theme.register({
      id: entry.id,
      colorScheme: entry.colorScheme,
      tokens: { ...entry.tokens },
    }))
  }

  /** Paint the backdrop on the body (cover, centered); '' restores none. */
  const paintBackdrop = (image: string): void => {
    const style = document.body.style
    if (image === '') {
      style.removeProperty('background-image')
      style.removeProperty('background-size')
      style.removeProperty('background-position')
      style.removeProperty('background-repeat')
      style.removeProperty('background-attachment')
      return
    }
    style.backgroundImage = `url("${image}")`
    style.backgroundSize = 'cover'
    style.backgroundPosition = 'center'
    style.backgroundRepeat = 'no-repeat'
    style.backgroundAttachment = 'fixed'
  }

  // Boot replay: when the entry's config form lands (async load), re-apply the
  // saved layer, re-register every frozen theme and repaint the backdrop,
  // then notify the panel.
  const scope = ctx.configForms.get<SkinLabConfig>(SKIN_LAB_ENTRY_ID)
  const adopt = (): void => {
    const value = scope.getSnapshot().value
    saved = value?.overrides ?? {}
    applySavedLayer(saved)
    for (const entry of frozen) frozenDisposers.get(entry.id)?.()
    frozenDisposers.clear()
    frozen = value?.themes ?? []
    for (const entry of frozen) registerFrozen(entry)
    background = value?.background ?? ''
    customBackdrop = value?.customBackdrop ?? ''
    backdropLocked = value?.backdropLocked ?? false
    paintBackdrop(background)
    notify(durableListeners)
  }
  scope.subscribe(adopt)
  // The form's snapshot can already be resolved when we subscribe (the mirror
  // derives on construction) and `subscribe` reports only later changes, so
  // adopt once explicitly: an already-saved skin must replay on boot.
  adopt()

  return {
    tokens,
    getCurrent(name: string): string {
      return getComputedStyle(document.body).getPropertyValue(name).trim()
    },
    getTrial(): ThemeTokenOverrides {
      return trial
    },
    setTrial(map: ThemeTokenOverrides): void {
      trial = map
      applyTrialLayer()
      notify(trialListeners)
    },
    resetTrial(): void {
      trial = {}
      trialDisposer?.()
      trialDisposer = undefined
      notify(trialListeners)
    },
    subscribeTrial(listener: () => void): () => void {
      trialListeners.add(listener)
      return () => { trialListeners.delete(listener) }
    },
    getSaved(): ThemeTokenOverrides {
      return saved
    },
    async save(map: ThemeTokenOverrides): Promise<void> {
      saved = map
      applySavedLayer(saved)
      notify(durableListeners)
      await scope.set('overrides', map)
    },
    async clearSaved(): Promise<void> {
      saved = {}
      savedDisposer?.()
      savedDisposer = undefined
      notify(durableListeners)
      await scope.set('overrides', {})
    },
    async applyBackground(image: string): Promise<void> {
      background = image
      paintBackdrop(background)
      notify(durableListeners)
      await scope.set('background', image)
    },
    getBackground(): string {
      return background
    },
    getBackdropLocked(): boolean {
      return backdropLocked
    },
    async setBackdropLocked(locked: boolean): Promise<void> {
      backdropLocked = locked
      notify(durableListeners)
      await scope.set('backdropLocked', locked)
    },
    async setCustomBackdrop(image: string): Promise<void> {
      customBackdrop = image
      background = image
      backdropLocked = true
      paintBackdrop(background)
      notify(durableListeners)
      await scope.set('customBackdrop', image)
      await scope.set('background', image)
      await scope.set('backdropLocked', true)
    },
    getThemes(): readonly FrozenTheme[] {
      return frozen
    },
    async freezeTheme(colorScheme: 'light' | 'dark', tokenMap: Record<string, string>): Promise<string> {
      const id = `skin-lab-${Date.now().toString(36)}`
      const entry: FrozenTheme = { id, colorScheme, tokens: { ...tokenMap } }
      registerFrozen(entry)
      frozen = [...frozen, entry]
      notify(durableListeners)
      await scope.set('themes', frozen)
      return id
    },
    async removeTheme(id: string): Promise<void> {
      frozenDisposers.get(id)?.()
      frozenDisposers.delete(id)
      frozen = frozen.filter(entry => entry.id !== id)
      notify(durableListeners)
      await scope.set('themes', frozen)
    },
    applyTheme(id: string): void {
      theme.setTheme(id)
    },
    resetTheme(): void {
      theme.setTheme('system')
    },
    subscribe(listener: () => void): () => void {
      return ctx.on('theme/change', listener)
    },
    subscribeSaved(listener: () => void): () => void {
      durableListeners.add(listener)
      return () => { durableListeners.delete(listener) }
    },
    snapshot(): ThemeSnapshot {
      return theme.getTheme()
    },
  }
}
