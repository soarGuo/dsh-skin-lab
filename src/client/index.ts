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
// Type-only: pulls the settingsScope binder seat (ctx.settingsScope) into the Context merge.
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
// Type-only: pulls the slots registry seat (ctx.slots) into the Context merge
// (owned by ui-renderer since 0.1.2; ui-slots contributes the SlotMap types).
import type {} from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
// The client context IS the cordis Context since 0.1.2 (dsh-client-runtime retired).
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import { SkinStudioPanel } from './skin-studio.tsx'
import { createStudio } from './studio-controller.ts'
import { STUDIO_CSS } from './studio.css.ts'

/** Services required before the lab can mount its section and saved layer.
 * `connection` + `remote` are the settingsScope transport — without them the
 * binder may read a missing connection at apply time and the durable state
 * silently never replays (the restart-loses-everything bug). */
export const inject = ['slots', 'theme', 'settingsScope', 'connection', 'remote']

const STYLE_TAG_ID = 'dsh-skin-lab/studio.css'

/** Inject the panel stylesheet once (idempotent under re-evaluation). */
function insertStyles(): void {
  if (typeof document === 'undefined') return
  if (document.querySelector(`style[data-plugin-css="${STYLE_TAG_ID}"]`) !== null) return
  const tag = document.createElement('style')
  tag.dataset.plugin = 'dsh-skin-lab'
  tag.dataset.pluginCss = STYLE_TAG_ID
  tag.textContent = STUDIO_CSS
  document.head.append(tag)
}

/**
 * Register the Skin Lab as a first-level settings section. The lab is one
 * plugin activation; its controller closes over the theme + settings services.
 * The saved skin replays on boot (settings scope adoption) and the panel
 * unmount (section switch / settings close) restores only the try-on layer —
 * the saved layer stays.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  insertStyles()
  const studio = createStudio(ctx)
  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: 'skin-lab',
    order: 130,
    label: () => '皮肤实验室',
  }, () => createElement(SkinStudioPanel, { studio })))
}
