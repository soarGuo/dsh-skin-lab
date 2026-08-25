/**
 * Browser-side regression tests for the Skin Lab panel. Key pinned behaviors:
 *  - editing ONE scheme always yields a complete { light, dark } pair
 *    (the original white-screen regression),
 *  - the draft lives in the controller (NOT the panel), so unmounting the
 *    panel never discards it,
 *  - "save" forwards the draft through the controller save API.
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
  zh: '品牌主色（按钮主色、焦点环）',
  usedBy: ['对话区'],
  light: '#112233',
  dark: '#332211',
}

interface FakeController extends StudioController {
  setTrialMock: ReturnType<typeof vi.fn>
  saveMock: ReturnType<typeof vi.fn>
  applyBackgroundMock: ReturnType<typeof vi.fn>
  /** Flip the stub's backdrop lock (simulates the durable toggle). */
  setLockedForTest(locked: boolean): void
}

function makeStudio(): FakeController {
  const trialListeners = new Set<() => void>()
  let currentTrial: Record<string, unknown> = {}
  const setTrialMock = vi.fn((map: Record<string, unknown>) => {
    currentTrial = map
    for (const listener of trialListeners) listener()
  })
  const resetTrialMock = vi.fn(() => {
    currentTrial = {}
    for (const listener of trialListeners) listener()
  })
  const saveMock = vi.fn(() => Promise.resolve())
  const applyBackgroundMock = vi.fn(() => Promise.resolve())
  let backdropLocked = false
  return {
    tokens: [TOKEN],
    getCurrent: () => '#112233',
    getTrial: () => currentTrial as never,
    setTrial: setTrialMock,
    resetTrial: resetTrialMock,
    subscribeTrial: (listener) => {
      trialListeners.add(listener)
      return () => { trialListeners.delete(listener) }
    },
    getSaved: () => ({}),
    save: saveMock,
    clearSaved: vi.fn(() => Promise.resolve()),
    applyBackground: applyBackgroundMock,
    getBackground: () => '',
    getBackdropLocked: () => backdropLocked,
    setBackdropLocked: vi.fn((locked: boolean) => {
      backdropLocked = locked
      return Promise.resolve()
    }),
    setCustomBackdrop: vi.fn(() => {
      backdropLocked = true
      return Promise.resolve()
    }),
    getThemes: () => [],
    freezeTheme: vi.fn(() => Promise.resolve('skin-lab-test')),
    removeTheme: vi.fn(() => Promise.resolve()),
    applyTheme: vi.fn(),
    resetTheme: vi.fn(),
    subscribe: () => () => {},
    subscribeSaved: () => () => {},
    snapshot: () => ({
      preference: 'dark',
      active: { id: 'dark', colorScheme: 'dark', tokens: {} },
      themes: [],
      revision: 1,
    }),
    setTrialMock,
    saveMock,
    applyBackgroundMock,
    setLockedForTest: (locked) => { backdropLocked = locked },
  }
}

interface Harness {
  container: HTMLDivElement
  root: Root
  studio: FakeController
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

  it('editing ONE scheme still yields a complete { light, dark } pair (white-screen regression)', () => {
    const harness = mount()
    const row = harness.container.querySelector('.ss-rowMain')
    expect(row).not.toBeNull()
    act(() => { row!.dispatchEvent(new MouseEvent('click', { bubbles: true })) })

    const lightInput = harness.container.querySelector('.ss-field:nth-child(1) .ss-textInput') as HTMLInputElement
    expect(lightInput).not.toBeNull()
    fireInput(lightInput, 'rgb(1, 2, 3)')

    const last = harness.studio.setTrialMock.mock.calls.at(-1)![0] as Record<string, { light: string; dark: string }>
    expect(last[TOKEN.name]).toEqual({ light: 'rgb(1, 2, 3)', dark: '#332211' })
    harness.root.unmount()
  })

  it('unmounting the panel does NOT discard the draft (controller owns it)', () => {
    const harness = mount()
    const row = harness.container.querySelector('.ss-rowMain')
    act(() => { row!.dispatchEvent(new MouseEvent('click', { bubbles: true })) })
    const lightInput = harness.container.querySelector('.ss-field:nth-child(1) .ss-textInput') as HTMLInputElement
    fireInput(lightInput, 'rgb(1, 2, 3)')

    act(() => { harness.root.unmount() })
    // The draft outlives the panel: no reset call rode the unmount path.
    expect(harness.studio.resetTrial).not.toHaveBeenCalled()
    expect(harness.studio.getTrial()).toEqual({ [TOKEN.name]: { light: 'rgb(1, 2, 3)', dark: '#332211' } })
  })

  it('saving forwards the draft through the controller save API', () => {
    const harness = mount()
    const row = harness.container.querySelector('.ss-rowMain')
    act(() => { row!.dispatchEvent(new MouseEvent('click', { bubbles: true })) })
    const lightInput = harness.container.querySelector('.ss-field:nth-child(1) .ss-textInput') as HTMLInputElement
    fireInput(lightInput, 'rgb(10, 20, 30)')

    const saveButton = [...harness.container.querySelectorAll('.ss-btn')]
      .find(button => button.textContent === '保存为皮肤') as HTMLButtonElement
    expect(saveButton).not.toBeNull()
    expect(saveButton.disabled).toBe(false)
    act(() => { saveButton.click() })

    expect(harness.studio.saveMock.mock.calls.length).toBe(1)
    expect((harness.studio.saveMock.mock.calls[0]![0] as Record<string, { light: string; dark: string }>)[TOKEN.name])
      .toEqual({ light: 'rgb(10, 20, 30)', dark: '#332211' })
    harness.root.unmount()
  })

  it('applying a preset keeps the backdrop while the lock is on (backdrop independence)', async () => {
    const harness = mount()
    harness.studio.setLockedForTest(true)
    const presetCard = [...harness.container.querySelectorAll('.ss-presetCard')]
      .find(button => button.textContent?.includes('天空蓝')) as HTMLButtonElement
    expect(presetCard).not.toBeNull()
    act(() => { presetCard.click() })
    // save runs, but the backdrop must NOT be replaced while locked.
    await Promise.resolve()
    expect(harness.studio.saveMock.mock.calls.length).toBe(1)
    expect(harness.studio.applyBackgroundMock.mock.calls.length).toBe(0)
    harness.root.unmount()
  })
})
