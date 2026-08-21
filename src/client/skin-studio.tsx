/**
 * Skin Studio panel: the settings-section surface for skin authors.
 * Token browser (grouped, searchable) + per-token light/dark editor with live
 * try-on + JSON export and freeze-as-theme. Pure browser work over the
 * official theme service — no host round-trips.
 */

import { useEffect, useMemo, useState, type ReactElement } from 'react'
import type { ThemeTokenOverrides } from '@deepseek-ai/dsh-client-ui-theme/client'
import type { StudioController, StudioToken } from './studio-controller.ts'

const GROUPS = [
  { key: 'alias', label: '语义 Alias' },
  { key: 'specific', label: '组件 Specific' },
  { key: 'static', label: '色板 Static' },
  { key: 'other', label: '其他 Other' },
] as const

type GroupKey = (typeof GROUPS)[number]['key'] | 'dynamic'

const HEX_RE = /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/

/** Whether a CSS value can paint a solid color swatch. */
function isColorValue(value: string): boolean {
  if (value === '') return false
  if (HEX_RE.test(value)) return true
  return /^(rgb|rgba|hsl|hsla|oklch|oklab|color)\(/.test(value)
}

/** Trim to the color-input contract (#rrggbb); empty when not a hex color. */
function toColorInput(value: string | undefined): string {
  if (typeof value !== 'string') return '#000000'
  const v = value.trim()
  return /^#[0-9a-fA-F]{6}$/.test(v) ? v : '#000000'
}

interface StudioPanelProps {
  studio: StudioController
}

export function SkinStudioPanel(props: StudioPanelProps): ReactElement {
  const { studio } = props
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<GroupKey>('alias')
  const [trial, setTrial] = useState<ThemeTokenOverrides>({})
  const [expanded, setExpanded] = useState<string | null>(null)
  const [version, setVersion] = useState(0)
  const [note, setNote] = useState('')

  // Follow theme/change so effective values refresh while try-on edits land.
  useEffect(() => {
    const off = studio.subscribe(() => { setVersion(v => v + 1) })
    // Unmount restores the shipped look: the try-on layer dies with the panel.
    return () => {
      off()
      studio.applyOverrides(null)
    }
  }, [studio])

  // Every trial change replaces the whole try-on layer.
  useEffect(() => {
    studio.applyOverrides(trial)
  }, [studio, trial])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return studio.tokens.filter((token) => {
      if (tab === 'dynamic' ? !token.dynamic : token.dynamic || token.group !== tab) return false
      if (needle === '') return true
      return token.name.toLowerCase().includes(needle)
        || token.description.toLowerCase().includes(needle)
    })
  }, [studio.tokens, query, tab, version])

  const trialCount = Object.keys(trial).length

  const edit = (
    name: string,
    scheme: 'light' | 'dark',
    value: string,
    base: { light: string; dark: string },
  ): void => {
    setTrial(prev => ({ ...prev, [name]: { ...base, [scheme]: value } }))
  }
  const resetToken = (name: string): void => {
    setTrial((prev) => {
      const next = { ...prev }
      delete next[name]
      return next
    })
  }
  const resetAll = (): void => { setTrial({}) }

  const flash = (text: string): void => {
    setNote(text)
    window.setTimeout(() => { setNote('') }, 3000)
  }

  const exportObject = (): { name: string; overrides: ThemeTokenOverrides } => ({
    name: 'skin-studio-trial',
    overrides: trial,
  })

  const copyJson = (): void => {
    const text = JSON.stringify(exportObject(), null, 2)
    const done = (): void => { flash('已复制到剪贴板') }
    const fail = (): void => { flash('复制失败，请手动选择文本') }
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text).then(done, fail)
    } else {
      fail()
    }
  }

  const downloadJson = (): void => {
    const text = JSON.stringify(exportObject(), null, 2)
    const blob = new Blob([text], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'skin-studio-trial.json'
    link.click()
    URL.revokeObjectURL(url)
    flash('已下载 skin-studio-trial.json')
  }

  const freeze = (): void => {
    if (trialCount === 0) {
      flash('先试穿至少一个 token 再固化')
      return
    }
    const scheme = studio.snapshot().active.colorScheme
    const tokens: Record<string, string> = {}
    for (const [name, modes] of Object.entries(trial)) tokens[name] = modes[scheme]
    const id = studio.freezeTheme(scheme, tokens)
    flash(`已固化为主题「${id}」，可在设置 → 通用 → 外观里切换`)
  }

  const renderEditor = (token: StudioToken): ReactElement => {
    // Fall back per scheme: the trial layer may carry only one mode while the
    // author edits the first one; catalog tokens fall back to shipped values,
    // dynamic tokens to the current effective value.
    const modes = {
      light: trial[token.name]?.light ?? (token.light !== '' ? token.light : studio.getCurrent(token.name)),
      dark: trial[token.name]?.dark ?? (token.dark !== '' ? token.dark : studio.getCurrent(token.name)),
    }
    const field = (scheme: 'light' | 'dark'): ReactElement => (
      <div className="ss-field">
        <span className="ss-fieldLabel">{scheme}</span>
        <div className="ss-fieldRow">
          <input
            type="color"
            className="ss-colorInput"
            value={toColorInput(modes[scheme])}
            onChange={(event) => { edit(token.name, scheme, event.target.value, modes) }}
            aria-label={`${token.name} ${scheme}`}
          />
          <input
            type="text"
            className="ss-textInput"
            value={modes[scheme]}
            onChange={(event) => { edit(token.name, scheme, event.target.value, modes) }}
            spellCheck={false}
          />
        </div>
      </div>
    )
    return (
      <div className="ss-editor">
        {field('light')}
        {field('dark')}
        <div className="ss-editorActions">
          <span className="ss-note">修改立即生效，关闭面板即还原</span>
          {trial[token.name] !== undefined && (
            <button type="button" className="ss-btn" onClick={() => { resetToken(token.name) }}>
              还原此 token
            </button>
          )}
        </div>
      </div>
    )
  }

  const renderRow = (token: StudioToken): ReactElement => {
    const current = studio.getCurrent(token.name)
    const color = isColorValue(current) ? current : ''
    const trialed = trial[token.name]
    const pairDot = (scheme: 'light' | 'dark', value: string): ReactElement => (
      <span className="ss-pair">
        <span
          className="ss-pairDot"
          style={isColorValue(value) ? { backgroundColor: value } : undefined}
        />
        <span className="ss-pairLabel">{scheme === 'light' ? 'L' : 'D'}</span>
      </span>
    )
    return (
      <div key={token.name} className="ss-row">
        <div
          className="ss-rowMain"
          onClick={() => { setExpanded(expanded === token.name ? null : token.name) }}
        >
          <span
            className={color === '' ? 'ss-swatch ss-swatchMuted' : 'ss-swatch'}
            style={color === '' ? undefined : { backgroundColor: color }}
          />
          <span className="ss-tokenMeta">
            <div className="ss-tokenName">{token.name}</div>
            <div className="ss-tokenDesc">{token.description || (token.dynamic ? '动态注册 token' : current)}</div>
          </span>
          <span className="ss-rowValue">
            {pairDot('light', trialed ? trialed.light : token.light)}
            {pairDot('dark', trialed ? trialed.dark : token.dark)}
            {trialed !== undefined && <span className="ss-trialMark">试穿</span>}
          </span>
        </div>
        {expanded === token.name && renderEditor(token)}
      </div>
    )
  }

  return (
    <div data-skin-studio="">
      <div className="ss-toolbar">
        <input
          type="text"
          className="ss-search"
          placeholder="搜索 token 名称或描述…"
          value={query}
          onChange={(event) => { setQuery(event.target.value) }}
        />
        <span className="ss-status">
          试穿
          <span className="ss-badge">{trialCount}</span>
        </span>
        <button type="button" className="ss-btn" disabled={trialCount === 0} onClick={resetAll}>
          全部还原
        </button>
        <button type="button" className="ss-btn" disabled={trialCount === 0} onClick={copyJson}>
          复制 JSON
        </button>
        <button type="button" className="ss-btn" disabled={trialCount === 0} onClick={downloadJson}>
          下载 JSON
        </button>
        <button type="button" className="ss-btn ss-btnPrimary" disabled={trialCount === 0} onClick={freeze}>
          固化为主题
        </button>
        {note !== '' && <span className="ss-noteOk">{note}</span>}
      </div>

      <div className="ss-tabs">
        {GROUPS.map((group) => (
          <button
            key={group.key}
            type="button"
            className={tab === group.key ? 'ss-tab ss-tabActive' : 'ss-tab'}
            onClick={() => { setTab(group.key) }}
          >
            {group.label}
          </button>
        ))}
        {studio.tokens.some(t => t.dynamic) && (
          <button
            type="button"
            className={tab === 'dynamic' ? 'ss-tab ss-tabActive' : 'ss-tab'}
            onClick={() => { setTab('dynamic') }}
          >
            动态 Dynamic
          </button>
        )}
      </div>

      <div className="ss-list" style={{ marginTop: 8 }}>
        {filtered.length === 0
          ? <div className="ss-empty">没有匹配的 token</div>
          : filtered.map(renderRow)}
      </div>

      <div className="ss-hint">
        提示：点击 token 行展开 light/dark 编辑器，修改即时试穿（仅本页生效，关闭面板自动还原）。
        「复制 JSON」得到 override 格式，「固化为主题」把当前明暗值注册成可选主题——固化结果重启后仍在，
        不想要时刷新页面即可（固化主题随插件会话生命周期存在）。
      </div>
    </div>
  )
}
