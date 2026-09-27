/**
 * Durable-state binding tests for the 0.1.7 migration.
 *
 * The panel tests use a fake controller, so they never touch the persistence
 * seam. These cover the part that actually broke on 0.1.7: the lab must bind
 * the Host entry's config form (by entry id) rather than the removed
 * `settingsScope` binder, adopt an already-saved skin on boot, and write single
 * fields back through the form.
 */

import { describe, expect, it, vi } from 'vitest'
import { createStudio, type SkinLabConfig } from '../src/client/studio-controller.ts'

/** The Host profile entry id that owns the durable config. */
const ENTRY_ID = 'ui-skin-lab'

interface Harness {
  ctx: {
    configForms: { get: ReturnType<typeof vi.fn> }
    get: (name: string) => unknown
    effect: (fn: () => unknown) => () => void
    on: () => () => void
  }
  form: {
    getSnapshot: () => { status: string; value: SkinLabConfig | undefined }
    subscribe: ReturnType<typeof vi.fn>
    set: ReturnType<typeof vi.fn>
  }
  push: (value: SkinLabConfig | undefined) => void
}

/**
 * Minimal client context: only the seats `createStudio` actually reads.
 * @param initial - durable value the form snapshot starts with, if any.
 * @returns the context, the form spy bundle, and a snapshot pusher.
 */
function makeHarness(initial: SkinLabConfig | undefined): Harness {
  let current = initial
  const listeners = new Set<() => void>()
  const form = {
    getSnapshot: () => ({ status: current === undefined ? 'loading' : 'ready', value: current }),
    subscribe: vi.fn((listener: () => void) => {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    }),
    set: vi.fn(async () => true),
  }
  const theme = {
    exportInspectTokens: () => [],
    overrideTokens: () => () => {},
    register: () => () => {},
    setTheme: () => {},
    getTheme: () => 'system',
  }
  const ctx = {
    configForms: { get: vi.fn(() => form) },
    get: (name: string) => (name === 'theme' ? theme : undefined),
    effect: (fn: () => unknown) => {
      const disposer = fn()
      return typeof disposer === 'function' ? disposer as () => void : () => {}
    },
    on: () => () => {},
  }
  return { ctx, form, push: value => { current = value; for (const l of listeners) l() } }
}

const EMPTY: SkinLabConfig = {
  overrides: {}, themes: [], background: '', customBackdrop: '', backdropLocked: false,
}

describe('createStudio durable binding (DSH 0.1.7)', () => {
  it('binds the Host entry config form by entry id', () => {
    const h = makeHarness(EMPTY)
    createStudio(h.ctx as never)
    expect(h.ctx.configForms.get).toHaveBeenCalledWith(ENTRY_ID)
    // Boot replay is subscribed, not just read once.
    expect(h.form.subscribe).toHaveBeenCalledTimes(1)
  })

  it('adopts an already-saved skin on boot, before any later change', () => {
    const saved = { '--dsw-alias-bg-base': { light: 'rgb(1,2,3)', dark: 'rgb(4,5,6)' } }
    const h = makeHarness({ ...EMPTY, overrides: saved })
    const studio = createStudio(h.ctx as never)
    expect(studio.getSaved()).toEqual(saved)
  })

  it('adopts the saved layer when the snapshot lands later', () => {
    const h = makeHarness(undefined)
    const studio = createStudio(h.ctx as never)
    expect(studio.getSaved()).toEqual({})

    const saved = { '--dsw-alias-bg-base': { light: 'rgb(7,8,9)', dark: 'rgb(10,11,12)' } }
    h.push({ ...EMPTY, overrides: saved, background: 'preset:aurora' })
    expect(studio.getSaved()).toEqual(saved)
    expect(studio.getBackground()).toBe('preset:aurora')
  })

  it('writes single fields through the form', async () => {
    const h = makeHarness(EMPTY)
    const studio = createStudio(h.ctx as never)
    const map = { '--dsw-alias-bg-base': { light: 'rgb(9,9,9)', dark: 'rgb(1,1,1)' } }
    await studio.save(map)
    expect(h.form.set).toHaveBeenCalledWith('overrides', map)
    await studio.setBackdropLocked(true)
    expect(h.form.set).toHaveBeenCalledWith('backdropLocked', true)
  })
})
