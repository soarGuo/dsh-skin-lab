//#region src/index.ts
/**
* Host half of the Skin Studio. v1 keeps every capability in the browser
* (token catalog, try-on layers, exports), so the host entry exists to make
* the bundle a loadable cordis plugin row. Future versions can grow a
* `/api/skin-studio/*` route here for skin-directory scaffolding.
* @module dsh-skin-studio
*/
/** Stable cordis plugin name (matches cordis.patch.yml insert id). */
const name = "ui-skin-studio";
/** No host services required for v1. */
const inject = [];
/** v1: no host-side work; the browser half owns the whole surface. */
function apply() {}
//#endregion
export { apply, inject, name };
