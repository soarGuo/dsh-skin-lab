import z from "@deepseek-ai/schemastery";
//#region src/index.ts
/** Stable cordis plugin name (matches cordis.patch.yml insert id). */
const name = "ui-skin-lab";
/** No host services required — the loader resolves config from this schema. */
const inject = [];
/**
* Profile entry id owning the durable Skin Lab state. This is the namespace the
* browser half passes to `configForms.get()` (0.1.7 keys settings by entry id,
* not by a plugin-chosen namespace string).
*/
const SKIN_LAB_ENTRY_ID = "ui-skin-lab";
const overrideModeSchema = z.object({
	light: z.string(),
	dark: z.string()
});
const frozenThemeSchema = z.object({
	id: z.string(),
	colorScheme: z.string(),
	tokens: z.dict(z.string())
});
/**
* Durable Skin Lab state, resolved by the loader from the profile entry.
*
* The whole object is volatile: the panel writes single fields from the browser
* (`save`, `applyBackground`, `freezeTheme`, …) and each write must land in the
* running reference without re-mounting the plugin.
*/
const Config = z.object({
	overrides: z.dict(overrideModeSchema).default({}),
	themes: z.array(frozenThemeSchema).default([]),
	background: z.string().default(""),
	customBackdrop: z.string().default(""),
	backdropLocked: z.boolean().default(false)
}).volatile();
/**
* Nothing to register on the host: 0.1.7 keeps this entry's config in the
* profile patch, and the browser half owns every read and write.
* @param _ctx - cordis context (unused; kept for the plugin seam).
*/
function apply(_ctx) {}
//#endregion
export { Config, SKIN_LAB_ENTRY_ID, apply, inject, name };
