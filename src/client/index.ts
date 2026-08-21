/**
 * Browser half of the Skin Studio: registers the Skin Studio as a first-level
 * settings section and injects the panel stylesheet. All runtime capability
 * comes through cordis services (slots + theme); platform packages stay
 * type-only imports so the bundle resolves through the loader module table.
 */

import { createElement } from 'react'
// Type-only: pulls the theme service seat (ctx.theme) into the Context merge.
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
// Type-only: pulls the settings.section SlotMap declaration into the slots registry types.
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
// Type-only: pulls the slots registry seat (ctx.slots) into the Context merge.
import type {} from '@deepseek-ai/dsh-client-ui-slots'
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import { SkinStudioPanel } from './skin-studio.tsx'
import { createStudio } from './studio-controller.ts'
import { STUDIO_CSS } from './studio.css.ts'

/** Services required before the studio can mount its section. */
export const inject = ['slots', 'theme']

const STYLE_TAG_ID = 'dsh-skin-studio/studio.css'

/** Inject the panel stylesheet once (idempotent under re-evaluation). */
function insertStyles(): void {
  if (typeof document === 'undefined') return
  if (document.querySelector(`style[data-plugin-css="${STYLE_TAG_ID}"]`) !== null) return
  const tag = document.createElement('style')
  tag.dataset.plugin = 'dsh-skin-studio'
  tag.dataset.pluginCss = STYLE_TAG_ID
  tag.textContent = STUDIO_CSS
  document.head.append(tag)
}

/**
 * Register the Skin Studio as a first-level settings section. The studio is
 * one plugin activation; its controller closes over the theme service and
 * the panel unmount (section switch / settings close) restores the try-on.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  insertStyles()
  const studio = createStudio(ctx)
  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: 'skin-studio',
    order: 130,
    label: () => '皮肤工作台 Skin Studio',
  }, () => createElement(SkinStudioPanel, { studio })))
}
