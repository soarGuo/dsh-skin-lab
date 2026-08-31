import z from "schemastery";
//#region src/index.ts
/** Stable cordis plugin name (matches cordis.patch.yml insert id). */
const name = "ui-skin-lab";
/** No host services required — settings registration injects its own. */
const inject = [];
/** Settings namespace for durable saved overrides, owned by the Skin Lab. */
const SKIN_LAB_NAMESPACE = "skin-lab";
const overrideModeSchema = z.object({
	light: z.string(),
	dark: z.string()
});
const frozenThemeSchema = z.object({
	id: z.string(),
	colorScheme: z.string(),
	tokens: z.dict(z.string())
});
/** Durable Skin Lab state persisted in the `skin-lab` namespace. */
const SkinLabConfigSchema = z.object({
	overrides: z.dict(overrideModeSchema).default({}),
	themes: z.array(frozenThemeSchema).default([]),
	background: z.string().default(""),
	customBackdrop: z.string().default(""),
	backdropLocked: z.boolean().default(false)
});
/**
* Declare the namespace + schema so saved overrides persist and re-resolve
* across reloads. The browser half binds the scope, applies the layer on
* boot, and writes on save — the host side never renders anything.
* The settings service is optional (absent outside the file-backed web/CLI
* compositions); `installSection` registers the schema with the composition
* entry as the base layer and keeps the browser half in sync via setSource.
* @param ctx - cordis context.
*/
function apply(ctx) {
	ctx.inject(["settings"], (settingsCtx) => {
		settingsCtx.settings.installSection(settingsCtx, SKIN_LAB_NAMESPACE, SkinLabConfigSchema, {
			overrides: {},
			themes: [],
			background: "",
			customBackdrop: "",
			backdropLocked: false
		}, {
			setSource: () => {},
			onChange: () => {}
		});
	});
}
//#endregion
export { SKIN_LAB_NAMESPACE, SkinLabConfigSchema, apply, inject, name };
