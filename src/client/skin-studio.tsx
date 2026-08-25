/**
 * Skin Lab panel: the settings-section surface for skin authors.
 * Token browser (grouped, searchable, module-tagged) + per-token light/dark
 * editor with a live preview swatch, a sync-apply preset palette, durable
 * SAVE (override layer) and FREEZE (selectable theme, applied right here
 * since the official Appearance row only offers the built-ins).
 *
 * The draft lives in the controller on the PLUGIN fiber — switching sections
 * or closing settings never discards it; "全部还原" or a refresh does.
 */

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactElement } from 'react'
import type { ThemeTokenOverrides } from '@deepseek-ai/dsh-client-ui-theme/client'
import { SKIN_PRESETS } from './presets.ts'
import { compressBackdropImage } from './backdrop-upload.ts'
import type { StudioController, StudioToken } from './studio-controller.ts'

const GROUPS = [
  { key: 'alias', label: '语义 Alias' },
  { key: 'specific', label: '组件 Specific' },
  { key: 'static', label: '色板 Static' },
  { key: 'other', label: '其他 Other' },
] as const

type GroupKey = (typeof GROUPS)[number]['key'] | 'dynamic'

const HEX_RE = /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/

/** Curated palette for quick try-on swatches (brand + states + neutrals). */
const PRESET_COLORS = [
  '#4176e6', '#679efe', '#5686fe',
  '#ef4444', '#f25a5a', '#f59e0b', '#dd8629', '#eab308', '#22c55e', '#4ed17e',
  '#06b6d4', '#3b82f6', '#8b5cf6', '#a855f7', '#ec4899', '#f472b6',
  '#ffffff', '#f5f5f5', '#e5e5e5', '#9ca3af', '#52525b', '#292929', '#0f0f0f', '#000000',
]

/** Whether a CSS value can paint a solid color swatch. */
function isColorValue(value: string | undefined): boolean {
  if (typeof value !== 'string' || value === '') return false
  if (HEX_RE.test(value)) return true
  return /^(rgb|rgba|hsl|hsla|oklch|oklab|color)\(/.test(value)
}

/** Trim to the color-input contract (#rrggbb); fallback black when not hex. */
function toColorInput(value: string | undefined): string {
  if (typeof value !== 'string') return '#000000'
  const v = value.trim()
  return /^#[0-9a-fA-F]{6}$/.test(v) ? v : '#000000'
}

/**
 * Render the sample card for one token: the property the token drives is
 * painted with the current effective value (background / text / border /
 * shadow / filter), so authors SEE what they edit instead of reading hex.
 */
function previewStyle(token: StudioToken, current: string): CSSProperties {
  const name = token.name
  if (name.includes('shadow')) return { boxShadow: current }
  if (name.includes('blur')) return { filter: current }
  if (name.includes('border')) {
    return { border: `2px solid ${current}`, background: 'transparent' }
  }
  if (name.includes('-label')) {
    return { background: 'var(--dsw-alias-bg-layer-1)', color: current }
  }
  if (name.includes('scrollbar')) {
    return { background: `linear-gradient(to right, ${current}, ${current})` }
  }
  return { background: current }
}

function previewText(token: StudioToken): string {
  const name = token.name
  if (name.includes('-label')) return '示例文字 Aa'
  if (name.includes('border')) return '边框'
  if (name.includes('shadow')) return '阴影'
  if (name.includes('blur')) return '模糊'
  return ''
}

interface StudioPanelProps {
  studio: StudioController
}

export function SkinStudioPanel(props: StudioPanelProps): ReactElement {
  const { studio } = props
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<GroupKey>('alias')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [version, setVersion] = useState(0)
  const [trialVersion, setTrialVersion] = useState(0)
  const [durableVersion, setDurableVersion] = useState(0)
  const [note, setNote] = useState('')
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Follow theme/change (effective values, active theme) and the draft /
  // durable state. Draft cleanup is the controller's job — NOT the panel's.
  useEffect(() => {
    const offTheme = studio.subscribe(() => { setVersion(v => v + 1) })
    const offTrial = studio.subscribeTrial(() => { setTrialVersion(v => v + 1) })
    const offDurable = studio.subscribeSaved(() => { setDurableVersion(v => v + 1) })
    return () => {
      offTheme()
      offTrial()
      offDurable()
    }
  }, [studio])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return studio.tokens.filter((token) => {
      if (tab === 'dynamic' ? !token.dynamic : token.dynamic || token.group !== tab) return false
      if (needle === '') return true
      return token.name.toLowerCase().includes(needle)
        || token.zh.toLowerCase().includes(needle)
        || token.description.toLowerCase().includes(needle)
        || token.usedBy.some(label => label.toLowerCase().includes(needle))
    })
  }, [studio.tokens, query, tab, version])

  const trial = studio.getTrial()
  const trialCount = Object.keys(trial).length
  const savedCount = Object.keys(studio.getSaved()).length
  const themes = studio.getThemes()
  const snapshot = studio.snapshot()
  const activeTheme = snapshot.active.id
  void trialVersion
  void durableVersion

  const edit = (
    name: string,
    scheme: 'light' | 'dark',
    value: string,
    base: { light: string; dark: string },
  ): void => {
    const current = studio.getTrial()
    studio.setTrial({ ...current, [name]: { ...base, [scheme]: value } })
  }

  /** Apply one preset color to BOTH schemes (sync-apply row). */
  const applySwatch = (name: string, color: string, base: { light: string; dark: string }): void => {
    const current = studio.getTrial()
    studio.setTrial({ ...current, [name]: { ...base, light: color, dark: color } })
  }

  const resetToken = (name: string): void => {
    const current = studio.getTrial()
    const next = { ...current }
    delete next[name]
    studio.setTrial(next)
  }

  const flash = (text: string): void => {
    setNote(text)
    window.setTimeout(() => { setNote('') }, 3000)
  }

  const exportObject = (): { name: string; overrides: ThemeTokenOverrides } => ({
    name: 'skin-lab-trial',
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
    link.download = 'skin-lab-trial.json'
    link.click()
    URL.revokeObjectURL(url)
    flash('已下载 skin-lab-trial.json')
  }

  const save = (): void => {
    if (trialCount === 0) {
      flash('先试穿至少一个 token 再保存')
      return
    }
    void studio.save(trial).then(() => { flash('已保存为皮肤：刷新页面、重启 dsh 后仍会生效') })
  }

  /** Apply one built-in preset: saves it as the durable skin; the backdrop
   * follows only while the lock is off (locked = keep the user's backdrop). */
  const applyPreset = (presetId: string): void => {
    const preset = SKIN_PRESETS.find(p => p.id === presetId)
    if (preset === undefined) return
    void studio.save(preset.overrides).then(() => {
      if (studio.getBackdropLocked()) {
        flash(`已应用「${preset.label}」——背景图已锁定，保持当前背景`)
        return
      }
      void studio.applyBackground(preset.background).then(() => {
        flash(`已应用「${preset.label}」——配色 + 背景图已保存，跟随明暗切换，刷新后仍在`)
      })
    })
  }

  /** Restore the official look: drop the saved skin, backdrop, lock and draft. */
  const restoreOfficial = (): void => {
    studio.resetTrial()
    void studio.clearSaved().then(() => {
      void studio.applyBackground('').then(() => {
        void studio.setBackdropLocked(false).then(() => { flash('已恢复官方外观') })
      })
    })
  }

  /** Pick a local image, compress it, and store it as the durable custom backdrop. */
  const pickBackdrop = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0]
    event.target.value = '' // allow re-picking the same file
    if (file === undefined) return
    setUploading(true)
    void compressBackdropImage(file).then((dataUrl) => {
      return studio.setCustomBackdrop(dataUrl)
    }).then(() => {
      flash('自定义背景已应用并保存——背景图已自动锁定，切换主题不会覆盖')
    }).catch((error: unknown) => {
      flash(error instanceof Error ? error.message : '背景图处理失败')
    }).finally(() => {
      setUploading(false)
    })
  }

  const backdropLocked = studio.getBackdropLocked()

  /** Is the painted backdrop a custom upload (not one of the built-ins)? */
  const isCustomBackdrop = ((): boolean => {
    const current = studio.getBackground()
    if (current === '') return false
    return !SKIN_PRESETS.some(p => p.background === current)
  })()

  /** The preset currently applied (exact match against the saved layer). */
  const appliedPresetId = ((): string | undefined => {
    const savedJson = JSON.stringify(studio.getSaved())
    return SKIN_PRESETS.find(p => JSON.stringify(p.overrides) === savedJson)?.id
  })()

  const clearSaved = (): void => {
    void studio.clearSaved().then(() => { flash('已清除保存的皮肤，恢复官方外观') })
  }

  const freeze = (): void => {
    if (trialCount === 0) {
      flash('先试穿至少一个 token 再固化')
      return
    }
    const scheme = snapshot.active.colorScheme
    const tokens: Record<string, string> = {}
    for (const [name, modes] of Object.entries(trial)) tokens[name] = modes[scheme]
    void studio.freezeTheme(scheme, tokens).then((id) => {
      flash(`已固化主题「${id}」，点清单里的「应用」即可切换（持久有效）`)
    })
  }

  const renderEditor = (token: StudioToken): ReactElement => {
    // Fall back per scheme: the draft may carry only one mode while the
    // author edits the first one; catalog tokens fall back to shipped values,
    // dynamic tokens to the current effective value.
    const modes = {
      light: trial[token.name]?.light ?? (token.light !== '' ? token.light : studio.getCurrent(token.name)),
      dark: trial[token.name]?.dark ?? (token.dark !== '' ? token.dark : studio.getCurrent(token.name)),
    }
    const current = studio.getCurrent(token.name)
    const field = (scheme: 'light' | 'dark'): ReactElement => (
      <div className="ss-field">
        <span className="ss-fieldLabel">{scheme === 'light' ? '☀ 亮色 Light' : '☾ 暗色 Dark'}</span>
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
        <div className="ss-preview">
          <span className="ss-fieldLabel">效果预览</span>
          <div className="ss-previewCard" style={previewStyle(token, current)}>
            {previewText(token)}
          </div>
        </div>
        <div className="ss-editorActions">
          <span className="ss-note">试穿草稿持续生效，直到「全部还原」或刷新页面</span>
          {trial[token.name] !== undefined && (
            <button type="button" className="ss-btn" onClick={() => { resetToken(token.name) }}>
              还原此 token
            </button>
          )}
        </div>
        <div className="ss-paletteRow">
          <span className="ss-fieldLabel">同步套色（亮暗同值）</span>
          <div className="ss-palette">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                className="ss-paletteDot"
                style={{ background: color }}
                title={color}
                aria-label={`套色 ${color}`}
                onClick={() => { applySwatch(token.name, color, modes) }}
              />
            ))}
          </div>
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
            <div className="ss-tokenDesc">{token.zh}</div>
            {token.usedBy.length > 0 && (
              <div className="ss-modules">
                {token.usedBy.slice(0, 3).map((label) => (
                  <span key={label} className="ss-moduleChip">{label}</span>
                ))}
                {token.usedBy.length > 3 && (
                  <span className="ss-moduleChip">+{token.usedBy.length - 3}</span>
                )}
              </div>
            )}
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
          placeholder="搜索 token、中文描述或模块…"
          value={query}
          onChange={(event) => { setQuery(event.target.value) }}
        />
        <span className="ss-status">
          试穿
          <span className="ss-badge">{trialCount}</span>
        </span>
        {savedCount > 0 && (
          <span className="ss-status">
            已保存
            <span className="ss-badge ss-badgeSaved">{savedCount}</span>
            <button type="button" className="ss-btn" onClick={clearSaved}>
              清除
            </button>
          </span>
        )}
        <button type="button" className="ss-btn" disabled={trialCount === 0} onClick={() => { studio.resetTrial() }}>
          全部还原
        </button>
        <button type="button" className="ss-btn ss-btnPrimary" disabled={trialCount === 0} onClick={save}>
          保存为皮肤
        </button>
        <button type="button" className="ss-btn" disabled={trialCount === 0} onClick={copyJson}>
          复制 JSON
        </button>
        <button type="button" className="ss-btn" disabled={trialCount === 0} onClick={downloadJson}>
          下载 JSON
        </button>
        <button type="button" className="ss-btn" disabled={trialCount === 0} onClick={freeze}>
          固化为主题
        </button>
        {note !== '' && <span className="ss-noteOk">{note}</span>}
      </div>

      <div className="ss-presets">
        <span className="ss-fieldLabel">风格预设 · 一键换肤（配色 + 背景图，应用即持久保存，跟随明暗切换）</span>
        <div className="ss-presetRow">
          {SKIN_PRESETS.map((preset) => {
            const base = preset.overrides['--dsw-alias-bg-base']
            const brand = preset.overrides['--dsw-alias-brand-primary']
            const label = preset.overrides['--dsw-alias-label-primary']
            const applied = appliedPresetId === preset.id
            return (
              <button
                key={preset.id}
                type="button"
                className={applied ? 'ss-presetCard ss-presetApplied' : 'ss-presetCard'}
                onClick={() => { applyPreset(preset.id) }}
              >
                {applied && <span className="ss-presetBadge">✓</span>}
                <span className="ss-presetBackdrop" style={{ backgroundImage: `url("${preset.background}")` }} />
                <span className="ss-presetBody">
                  <span className="ss-presetSwatches">
                    <span style={{ background: base.light }} />
                    <span style={{ background: brand.light }} />
                    <span style={{ background: label.light }} />
                    <span style={{ background: base.dark }} />
                    <span style={{ background: brand.dark }} />
                  </span>
                  <span className="ss-presetName">
                    {preset.label}
                    {applied && <span className="ss-presetCheck">✓ 已应用</span>}
                  </span>
                  <span className="ss-presetDesc">{preset.description}</span>
                </span>
              </button>
            )
          })}
          <button type="button" className="ss-presetCard ss-presetOfficial" onClick={restoreOfficial}>
            <span className="ss-presetBody">
              <span className="ss-presetSwatches">
                <span style={{ background: '#ffffff' }} />
                <span style={{ background: '#4176e6' }} />
                <span style={{ background: '#111111' }} />
                <span style={{ background: '#151517' }} />
                <span style={{ background: '#679efe' }} />
              </span>
              <span className="ss-presetName">恢复官方</span>
              <span className="ss-presetDesc">清除已保存的皮肤、背景图与试穿草稿，回到 DSH 默认外观</span>
            </span>
          </button>
          <button
            type="button"
            className={isCustomBackdrop ? 'ss-presetCard ss-presetApplied' : 'ss-presetCard ss-presetOfficial'}
            onClick={() => { fileInputRef.current?.click() }}
            disabled={uploading}
          >
            {isCustomBackdrop && <span className="ss-presetBadge">✓</span>}
            <span
              className="ss-presetBackdrop"
              style={isCustomBackdrop
                ? { backgroundImage: `url("${studio.getBackground()}")` }
                : { backgroundImage: 'none' }}
            >
              {isCustomBackdrop
                ? null
                : <span className="ss-uploadHint">＋</span>}
            </span>
            <span className="ss-presetBody">
              <span className="ss-presetName">
                自定义背景
                {isCustomBackdrop && <span className="ss-presetCheck">✓ 使用中</span>}
              </span>
              <label
                className="ss-lockRow"
                onClick={(event) => { event.stopPropagation() }}
              >
                <input
                  type="checkbox"
                  className="ss-lockCheck"
                  checked={backdropLocked}
                  onChange={(event) => {
                    void studio.setBackdropLocked(event.target.checked).then(() => {
                      flash(event.target.checked
                        ? '已开启背景锁定：切换主题不再更换背景'
                        : '已关闭背景锁定：切换主题将使用主题自带背景')
                    })
                  }}
                />
                <span>背景锁定</span>
              </label>
              <span className="ss-presetDesc">
                {uploading
                  ? '正在压缩…'
                  : backdropLocked
                    ? '已锁定：切换任何主题都保持当前背景；关闭锁定后主题会带回自带背景'
                    : '选一张本地图片（≤5MB），自动压缩到 1920px，上传后自动锁定'}
              </span>
            </span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={pickBackdrop}
          />
        </div>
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

      {themes.length > 0 && (
        <div className="ss-frozenList">
          <span className="ss-fieldLabel">已固化的主题（持久 · 在此应用 / 恢复官方）</span>
          {themes.map((entry) => (
            <div key={entry.id} className="ss-frozenRow">
              <span className="ss-frozenId">{entry.id}</span>
              <span className="ss-moduleChip">{entry.colorScheme === 'light' ? '☀ 亮色基底' : '☾ 暗色基底'}</span>
              <span className="ss-moduleChip">{Object.keys(entry.tokens).length} 个 token</span>
              {activeTheme === entry.id
                ? <span className="ss-moduleChip">✓ 当前应用</span>
                : (
                  <button
                    type="button"
                    className="ss-btn ss-btnPrimary"
                    onClick={() => { studio.applyTheme(entry.id); flash('已应用，切换设置节即可看到全局效果') }}
                  >
                    应用
                  </button>
                )}
              <button
                type="button"
                className="ss-btn"
                onClick={() => { void studio.removeTheme(entry.id).then(() => { flash('已移除主题') }) }}
              >
                移除
              </button>
            </div>
          ))}
          {activeTheme.startsWith('skin-lab-') && (
            <button type="button" className="ss-btn" onClick={() => { studio.resetTheme(); flash('已恢复官方外观') }}>
              恢复官方外观
            </button>
          )}
        </div>
      )}

      <div className="ss-hint">
        提示：点击 token 行展开编辑器——左侧修改亮/暗值即时试穿，中间预览卡显示实际渲染样子，下方色板一键同步套色。
        <br />
        <b>试穿草稿</b>：持续生效直到「全部还原」或刷新页面，切换设置节 / 关闭设置面板都不会丢失；
        <br />
        <b>保存为皮肤</b>：持久化 override 层，刷新、重启 dsh 后自动重新应用（跟随明暗切换）；
        <br />
        <b>固化为主题</b>：按当前明暗模式生成一个真正的可选主题，持久有效，在本面板「应用 / 恢复官方」切换——
        官方外观页只提供内置明暗选项，自定义主题的切换入口就在这里；
        <br />
        <b>复制 / 下载 JSON</b>：用于分享或交给其他皮肤加载器。
      </div>
    </div>
  )
}
