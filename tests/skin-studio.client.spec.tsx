/**
 * Browser-side regression tests for the Skin Studio panel. The first test
 * pins the white-screen bug: editing ONE scheme of a token must always
 * produce a complete { light, dark } pair in the try-on layer — a missing
 * mode used to crash `toColorInput(undefined)` and blank the whole panel.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react-dom/test-utils'
import { createRoot, type Root } from 'react-dom/client'
import { createElement } from 'react'
import { SkinStudioPanel } from '../src/client/skin-studio.tsx'
import type { StudioController, StudioToken } from '../src/client/studio-controller.ts'

const TOKEN: StudioToken = {
  name: '--dsw-alias-brand-primary',
  group: 'alias',
  description: 'Primary brand accent.',
  light: '#112233',
  dark: '#332211',
}

function makeStudio(): StudioController {
  return {
    tokens: [TOKEN],
    getCurrent: () => '#112233',
    applyOverrides: vi.fn(),
    freezeTheme: () => 'skin-studio-test',
    subscribe: () => () => {},
    snapshot: () => ({
      preference: 'dark',
      active: { id: 'dark', colorScheme: 'dark', tokens: {} },
      themes: [],
      revision: 1,
    }),
  }
}

interface Harness {
  container: HTMLDivElement
  root: Root
  studio: StudioController
}

function mount(): Harness {
  const container = document.createElement('div')
  document.body.append(container)
  const studio = makeStudio()
  const root = createRoot(container)
  act(() => { root.render(createElement(SkinStudioPanel, { studio })) })
  return { container, root, studio }
}

beforeEach(() => {
  document.body.innerHTML = ''
})

function fireInput(input: HTMLInputElement, value: string): void {
  act(() => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
    setter?.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

describe('SkinStudioPanel', () => {
  it('renders the token row without crashing', () => {
    const harness = mount()
    expect(harness.container.querySelector('.ss-tokenName')?.textContent).toBe(TOKEN.name)
    harness.root.unmount()
  })

  it('editing ONE scheme still applies a complete { light, dark } pair (white-screen regression)', () => {
    const harness = mount()
    const row = harness.container.querySelector('.ss-rowMain')
    expect(row).not.toBeNull()
    act(() => { row!.dispatchEvent(new MouseEvent('click', { bubbles: true })) })

    // Only the light text input changes; dark must be filled from defaults.
    const lightInput = harness.container.querySelector('.ss-field:nth-child(1) .ss-textInput') as HTMLInputElement
    expect(lightInput).not.toBeNull()
    fireInput(lightInput, 'rgb(1, 2, 3)')

    const calls = (harness.studio.applyOverrides as ReturnType<typeof vi.fn>).mock.calls
    expect(calls.length).toBeGreaterThan(0)
    const last = calls[calls.length - 1]![0] as Record<string, { light: string; dark: string }>
    expect(last[TOKEN.name]).toEqual({ light: 'rgb(1, 2, 3)', dark: '#332211' })
    harness.root.unmount()
  })

  it('unmounting restores the shipped look (try-on layer removed)', () => {
    const harness = mount()
    act(() => { harness.root.unmount() })
    const calls = (harness.studio.applyOverrides as ReturnType<typeof vi.fn>).mock.calls
    expect(calls[calls.length - 1]![0]).toBeNull()
  })
})
