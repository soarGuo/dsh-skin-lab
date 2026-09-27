/**
 * Extract the official --dsw-* theme token catalog from the DSH checkout's
 * ui-theme stylesheets into a TypeScript module the Skin Lab bundles.
 *
 * The catalog carries two author-facing enrichments:
 *  - a Chinese description per token (semantic role, e.g. "应用基础背景"),
 *  - a module list (`usedBy`) derived by scanning every official client
 *    package stylesheet for `var(--dsw-*)` references and mapping the
 *    declaring package to its Chinese surface name.
 *
 * Re-run after a DSH upgrade:  node scripts/extract-tokens.mjs <path-to-dsh-checkout>
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(process.argv[2] ?? process.cwd())
const stylesDir = join(root, 'packages', 'client', 'ui-theme', 'src', 'styles')
const design = readFileSync(join(stylesDir, 'design-platform.css'), 'utf8')
const gradient = readFileSync(join(stylesDir, 'gradient-shadow-text.css'), 'utf8')

/** Block-aware parse: body{} = light, body[data-ds-dark-theme]{} = dark. */
function parse(file, groups) {
  const tokens = new Map()
  let mode = 'light'
  let pending = null // { name, buffer } for multi-line values (--dsw-shadow-lv3)
  const settle = () => {
    if (!pending) return
    const entry = tokens.get(pending.name) ?? { light: '', dark: '' }
    entry[mode] = pending.buffer.trim()
    tokens.set(pending.name, entry)
    pending = null
  }
  for (const raw of file.split('\n')) {
    const line = raw.trim()
    if (line === 'body {') { settle(); mode = 'light'; continue }
    if (line === 'body[data-ds-dark-theme] {') { settle(); mode = 'dark'; continue }
    const start = /^(--dsw-[\w-]+)\s*:/.exec(line)
    if (start) {
      settle()
      const rest = line.slice(start[0].length)
      if (rest.includes(';')) {
        const entry = tokens.get(start[1]) ?? { light: '', dark: '' }
        entry[mode] = rest.split(';')[0].trim()
        tokens.set(start[1], entry)
      } else {
        pending = { name: start[1], buffer: rest }
      }
      continue
    }
    if (pending) {
      pending.buffer += ' ' + line
      if (line.includes(';')) settle()
    }
  }
  settle()
  for (const [name, value] of tokens) {
    const g = groups[name]
    if (!g) continue
    g.value ??= { light: '', dark: '' }
    g.value.light ||= value.light
    g.value.dark ||= value.dark
  }
}

const groups = {}
const add = (name, group, description = '') => { groups[name] = { name, group, description, value: { light: '', dark: '' } } }

// Static palette: every --dsw-static-* token, same value in both schemes.
for (const m of design.matchAll(/^\s*(--dsw-static-[\w-]+)\s*:/gm)) {
  add(m[1], 'static', 'Static palette color.')
}
// Alias layer: the semantic tokens skin authors override.
for (const m of design.matchAll(/^\s*(--dsw-alias-[\w-]+)\s*:/gm)) {
  add(m[1], 'alias', 'Semantic alias token.')
}
// Component-specific layer.
for (const m of design.matchAll(/^\s*(--dsw-specific-[\w-]+)\s*:/gm)) {
  add(m[1], 'specific', 'Component-specific token.')
}
// Typography / shadow / gradient masters (skip the per-property -font-* sub-variables).
for (const m of gradient.matchAll(/^\s*(--dsw-(?:font|shadow|lv|linear|mask)[\w-]*)\s*:/gm)) {
  const name = m[1]
  if (name.includes('-font-')) continue
  add(name, 'other', 'Typography, shadow or effect token.')
}

parse(design, groups)
parse(gradient, groups)

// Official descriptions for the inspected alias tokens (ThemeRuntime built-ins).
const descriptions = {
  '--dsw-alias-bg-base': 'Application base background.',
  '--dsw-alias-bg-layer-1': 'Primary raised surface background.',
  '--dsw-alias-bg-layer-2': 'Secondary nested surface background.',
  '--dsw-alias-bg-overlay': 'Overlay and popover background.',
  '--dsw-alias-border-l1': 'Primary subtle border.',
  '--dsw-alias-border-l2': 'Secondary stronger border.',
  '--dsw-alias-brand-primary': 'Primary brand accent.',
  '--dsw-alias-label-primary': 'Primary text color.',
  '--dsw-alias-label-secondary': 'Secondary text color.',
  '--dsw-alias-state-error-primary': 'Primary error state color.',
  '--dsw-alias-state-success-primary': 'Primary success state color.',
  '--dsw-alias-state-warn-primary': 'Primary warning state color.',
  '--dsw-specific-sidebar-fill': 'Sidebar column and title-row background.',
}
for (const [name, text] of Object.entries(descriptions)) if (groups[name]) groups[name].description = text

// Chinese role descriptions for the alias/specific layers (author-facing copy).
const zhDescriptions = {
  '--dsw-alias-bg-base': '应用基础背景（全局底色）',
  '--dsw-alias-bg-layer-1': '一级浮层表面（卡片、面板底）',
  '--dsw-alias-bg-layer-2': '二级嵌套表面（内嵌区域底）',
  '--dsw-alias-bg-layer-3': '三级嵌套表面（深层区域底）',
  '--dsw-alias-bg-mask-1': '遮罩（强）',
  '--dsw-alias-bg-mask-2': '遮罩（弱）',
  '--dsw-alias-bg-mask-3': '遮罩（中）',
  '--dsw-alias-bg-mask-photo': '图片遮罩',
  '--dsw-alias-bg-mask-drop': '下拉面板毛玻璃底',
  '--dsw-alias-bg-module-platform': '模块平台底色',
  '--dsw-alias-bg-multi-select': '多选组件底色',
  '--dsw-alias-bg-overlay': '弹层/浮层背景（弹窗、菜单）',
  '--dsw-alias-bg-skeleton': '骨架屏占位色',
  '--dsw-alias-border-inverted': '反色边框（暗底上用）',
  '--dsw-alias-border-inverted2': '反色边框二级',
  '--dsw-alias-border-l1': '边框一级（最浅分隔线）',
  '--dsw-alias-border-l2': '边框二级（常规边框）',
  '--dsw-alias-border-l2-darkmode-thin': '暗色细边框',
  '--dsw-alias-border-l3': '边框三级（强分隔）',
  '--dsw-alias-border-l4': '边框四级（最强）',
  '--dsw-alias-brand-primary': '品牌主色（按钮主色、焦点环）',
  '--dsw-alias-brand-primary-invert': '品牌主色反色',
  '--dsw-alias-brand-primary-new-colorprimary-new-color': '品牌主色（新版规范）',
  '--dsw-alias-brand-text': '品牌文字色',
  '--dsw-alias-button-contrast-fill': '高对比按钮填充',
  '--dsw-alias-button-elevated-fill': '悬浮按钮填充',
  '--dsw-alias-button-floating-fill': '浮动按钮填充',
  '--dsw-alias-button-floating-hover': '浮动按钮悬停',
  '--dsw-alias-button-ghost-active-border': '幽灵按钮激活边框',
  '--dsw-alias-button-ghost-active-fill': '幽灵按钮激活填充',
  '--dsw-alias-button-ghost-active-hover': '幽灵按钮激活悬停',
  '--dsw-alias-button-info-fill': '信息按钮填充（主操作）',
  '--dsw-alias-button-info-hover': '信息按钮悬停',
  '--dsw-alias-button-primary-dimmed': '主按钮弱化态',
  '--dsw-alias-button-primary-fill': '主按钮填充',
  '--dsw-alias-button-primary-hover': '主按钮悬停',
  '--dsw-alias-button-tool-bar-fill': '工具条按钮填充',
  '--dsw-alias-button-tool-bar-fill-invisible': '工具条按钮隐形填充',
  '--dsw-alias-button-tool-bar-hover': '工具条按钮悬停',
  '--dsw-alias-interactive-bg-active': '交互激活背景（选中项）',
  '--dsw-alias-interactive-bg-hover': '交互悬停背景（通用）',
  '--dsw-alias-interactive-bg-hover-accent': '交互悬停背景（强调）',
  '--dsw-alias-interactive-bg-hover-danger': '交互悬停背景（危险操作）',
  '--dsw-alias-interactive-bg-hover-solid': '交互悬停背景（实底）',
  '--dsw-alias-label-caption': '辅助说明文字',
  '--dsw-alias-label-dimmed': '弱化文字',
  '--dsw-alias-label-primary': '主文字（标题、正文）',
  '--dsw-alias-label-primary-bluish': '主文字（偏蓝变体）',
  '--dsw-alias-label-primary-dimmed': '主文字弱化',
  '--dsw-alias-label-primary-foreground': '主文字前景（深底上用）',
  '--dsw-alias-label-primary-inverted': '主文字反色（深底上用）',
  '--dsw-alias-label-secondary': '次级文字',
  '--dsw-alias-label-tertiary': '三级文字（最弱）',
  '--dsw-alias-markdown-citation': 'Markdown 引用块底',
  '--dsw-alias-markdown-code-block': '代码块背景',
  '--dsw-alias-markdown-code-block-banner': '代码块标题条',
  '--dsw-alias-markdown-code-segment-selected': '代码分段（选中）',
  '--dsw-alias-markdown-code-segment-unselected': '代码分段（未选中）',
  '--dsw-alias-markdown-inline-code': '行内代码背景',
  '--dsw-alias-markdown-placeholder': 'Markdown 占位符',
  '--dsw-alias-markdown-tag': 'Markdown 标签',
  '--dsw-alias-scrollbar-bg-l1': '滚动条轨道',
  '--dsw-alias-scrollbar-bg-l2': '滚动条轨道（内嵌）',
  '--dsw-alias-scrollbar-hover-l1': '滚动条悬停',
  '--dsw-alias-scrollbar-hover-l2': '滚动条悬停（内嵌）',
  '--dsw-alias-state-business-primary': '业务状态主色（DeepSeek 蓝）',
  '--dsw-alias-state-business-tertiary': '业务状态浅底',
  '--dsw-alias-state-error-primary': '错误状态主色',
  '--dsw-alias-state-error-secondary': '错误状态次色',
  '--dsw-alias-state-success-primary': '成功状态主色',
  '--dsw-alias-state-success-secondary': '成功状态次色',
  '--dsw-alias-state-success-tertiary': '成功状态浅底',
  '--dsw-alias-state-warn-label': '警告文字色',
  '--dsw-alias-state-warn-primary': '警告状态主色',
  '--dsw-alias-state-warn-secondary': '警告状态次色',
  '--dsw-alias-state-warn-tertiary': '警告状态浅底',
  '--dsw-alias-toast-bg': 'Toast 通知底色',
  '--dsw-alias-tooltip-bg': '工具提示底色',
  '--dsw-specific-bubble': '用户消息气泡底',
  '--dsw-specific-bubble-highlight': '用户消息气泡强调',
  '--dsw-specific-input-major': '主输入框底色',
  '--dsw-specific-login-input': '登录输入框底色',
  '--dsw-specific-menu': '菜单面板底色',
  '--dsw-specific-selector': '选择器底色',
  '--dsw-specific-sidebar-fill': '侧边栏列与标题行背景',
  '--dsw-specific-sidebar-nav-item-active': '侧边栏导航激活项',
  '--dsw-specific-sidebar-nav-item-active-accent': '侧边栏导航激活强调',
  '--dsw-specific-sidebar-nav-item-hover': '侧边栏导航悬停',
  '--dsw-specific-tip': '提示区域底色',
}
for (const [name, text] of Object.entries(zhDescriptions)) if (groups[name]) groups[name].zh = text

// Static palette families get a compact Chinese label too.
const staticFamily = {
  amber: '琥珀（警告色系）', blue: '蓝（品牌辅助色系）', deepseek: 'DeepSeek 品牌色系',
  green: '绿（成功色系）', red: '红（错误色系）', 'neutral-bluish': '冷灰（中性色系）', neutral: '暖灰（中性色系）',
}
for (const [family, label] of Object.entries(staticFamily)) {
  for (const name of Object.keys(groups)) {
    if (name.startsWith(`--dsw-static-${family}-`) && groups[name].description === 'Static palette color.') {
      groups[name].zh = `${label} ${name.slice(`--dsw-static-${family}-`.length)} 阶`
    }
  }
}

const rows = Object.values(groups).sort((a, b) => a.name.localeCompare(b.name))
// Scheme-invariant tokens (e.g. --dsw-mask-blur) ship a light value only: fall back.
for (const r of rows) {
  if (!r.value.dark) r.value.dark = r.value.light
}
const missing = rows.filter(r => !r.value.light || !r.value.dark)
if (missing.length) {
  console.error('tokens without both light and dark values:', missing.map(r => r.name).join(', '))
  process.exit(1)
}

// ---- usedBy: scan official client stylesheets for var(--dsw-*) references ----
const PACKAGE_LABELS = {
  'ui-attachment': '附件', 'ui-layout': '整体布局', 'ui-sidebar': '侧边栏', 'ui-conversation': '对话区',
  'ui-input-trigger': '输入触发', 'ui-commands': '命令面板', 'ui-settings': '设置', 'ui-settings-general': '设置·通用',
  'ui-settings-models': '设置·模型', 'ui-settings-plugins': '设置·插件', 'ui-skill': '技能', 'ui-subagent': '子智能体',
  'ui-model-selection': '模型选择', 'ui-plan': '计划模式', 'ui-goal': '目标', 'ui-jobs': '后台任务', 'ui-tool': '工具卡片',
  'ui-deliverables': '产物交付', 'ui-user-questions': '用户提问', 'ui-permission-presets': '权限预设',
  'ui-agent-preset': '预设选择', 'ui-workflow-run': '工作流', 'ui-workspace': '工作区', 'ui-theme': '主题外观',
  'ui-message-feedback': '消息反馈', 'ui-trajectory': '轨迹', 'ui-cordis': '插件面板', 'ui-directory-picker-browse': '目录选择',
  'ui-directory-picker-native': '目录选择（原生）', 'ui-settings-plugin-inventory': '设置·插件名录',
  'ui-slots': '插槽底座', 'web': '应用外壳', 'modules': '模块加载', 'hmr': '热重载',
}
function packageLabel(pkg) {
  for (const [key, label] of Object.entries(PACKAGE_LABELS)) {
    if (pkg.includes(key)) return label
  }
  return undefined
}
function walkCss(dir) {
  const files = []
  let stack = [dir]
  while (stack.length) {
    const current = stack.pop()
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === 'lib' || entry.name === 'dist') continue
      const full = join(current, entry.name)
      if (entry.isDirectory()) stack.push(full)
      else if (entry.name.endsWith('.css')) files.push(full)
    }
  }
  return files
}
const usage = new Map()
const clientDir = join(root, 'packages', 'client')
for (const pkg of readdirSync(clientDir)) {
  const label = packageLabel(pkg)
  if (label === undefined) continue
  const srcDir = join(clientDir, pkg, 'src')
  if (!statSync(srcDir, { throwIfNoEntry: false })?.isDirectory()) continue
  const found = new Set()
  for (const cssFile of walkCss(srcDir)) {
    const text = readFileSync(cssFile, 'utf8')
    for (const match of text.matchAll(/var\(\s*(--dsw-[\w-]+)/g)) {
      found.add(match[1])
    }
  }
  for (const tokenName of found) {
    if (!usage.has(tokenName)) usage.set(tokenName, [])
    usage.get(tokenName).push(label)
  }
}

const out = `// Generated by scripts/extract-tokens.mjs from the DSH checkout's ui-theme
// stylesheets (design-platform.css + gradient-shadow-text.css) plus a
// usage scan over official client package CSS. Do not edit by hand;
// re-run the script after a DSH upgrade.

/** One theme token with its shipped light/dark values and usage surface. */
export interface CatalogToken {
  /** CSS custom property name. */
  name: string
  /** Catalog group: static palette / semantic alias / component-specific / other. */
  group: 'static' | 'alias' | 'specific' | 'other'
  /** English description (prose for tooltips). */
  description: string
  /** Chinese role description (author-facing copy). */
  zh: string
  /** Official client surfaces that consume this token, deduped. */
  usedBy: readonly string[]
  /** Shipped value for the light scheme. */
  light: string
  /** Shipped value for the dark scheme. */
  dark: string
}

export const TOKEN_CATALOG: readonly CatalogToken[] = ${JSON.stringify(rows.map(r => ({
  name: r.name,
  group: r.group,
  description: r.description,
  zh: r.zh ?? r.description,
  usedBy: [...(usage.get(r.name) ?? [])].sort(),
  light: r.value.light,
  dark: r.value.dark,
})), null, 2).replace(/^\[/m, '[')}
`

const dest = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'client', 'token-catalog.generated.ts')
mkdirSync(dirname(dest), { recursive: true })
writeFileSync(dest, out)
const withUsage = rows.filter(r => (usage.get(r.name)?.length ?? 0) > 0).length
console.log(`wrote ${rows.length} tokens (${withUsage} with usage surface) -> ${dest}`)
