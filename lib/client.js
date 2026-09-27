window.__ModuleLoader__.load({
	id: "dsh-skin-lab",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/presets.ts
		const mode = (light, dark) => ({
			light,
			dark
		});
		/** '#rrggbb' → 'rr, gg, bb' for rgba() composition. */
		function hexToRgb(hex) {
			const value = hex.replace("#", "");
			const full = value.length === 3 ? value.split("").map((c) => c + c).join("") : value;
			const num = parseInt(full, 16);
			return `${num >> 16 & 255}, ${num >> 8 & 255}, ${num & 255}`;
		}
		/** Pack an SVG scene into a background-image data URI. */
		function svgBackground(svg) {
			return `data:image/svg+xml,${encodeURIComponent(svg)}`;
		}
		/** Vertical hue atmosphere with soft shapes — one scene per spectrum color. */
		function atmosphere(top, mid, bottom, shapes) {
			return svgBackground(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="0.55" stop-color="${mid}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/>${shapes}</svg>`);
		}
		function buildSpectrum(spec) {
			const canvasRgb = hexToRgb(spec.canvas);
			const layer2Rgb = hexToRgb(spec.layer2);
			const layer3Rgb = hexToRgb(spec.layer3);
			const nightBaseRgb = hexToRgb(spec.nightBase);
			const nightLayer1Rgb = hexToRgb(spec.nightLayer1);
			const nightLayer2Rgb = hexToRgb(spec.nightLayer2);
			const nightLayer3Rgb = hexToRgb(spec.nightLayer3);
			return {
				"--dsw-alias-bg-base": mode(`rgba(${canvasRgb}, 0.40)`, `rgba(${nightBaseRgb}, 0.55)`),
				"--dsw-alias-bg-layer-1": mode("rgba(255, 255, 255, 0.86)", `rgba(${nightLayer1Rgb}, 0.78)`),
				"--dsw-alias-bg-layer-2": mode(`rgba(${layer2Rgb}, 0.82)`, `rgba(${nightLayer2Rgb}, 0.74)`),
				"--dsw-alias-bg-layer-3": mode(`rgba(${layer3Rgb}, 0.78)`, `rgba(${nightLayer3Rgb}, 0.70)`),
				"--dsw-alias-bg-mask-1": mode(`rgba(${spec.shadowRgb}, 0.30)`, `rgba(${spec.shadowRgb}, 0.60)`),
				"--dsw-alias-bg-mask-2": mode(`rgba(${spec.shadowRgb}, 0.16)`, `rgba(${spec.shadowRgb}, 0.32)`),
				"--dsw-alias-bg-mask-3": mode(`rgba(${spec.shadowRgb}, 0.50)`, `rgba(${spec.shadowRgb}, 0.72)`),
				"--dsw-alias-bg-mask-photo": mode(`rgba(${spec.shadowRgb}, 0.88)`, `rgba(${spec.shadowRgb}, 0.90)`),
				"--dsw-alias-bg-mask-drop": mode("rgba(255, 255, 255, 0.78)", "rgba(12, 18, 28, 0.78)"),
				"--dsw-alias-bg-module-platform": mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
				"--dsw-alias-bg-multi-select": mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
				"--dsw-alias-bg-overlay": mode("rgba(255, 255, 255, 0.96)", `rgba(${nightLayer1Rgb}, 0.94)`),
				"--dsw-alias-bg-skeleton": mode(`rgba(${spec.shadowRgb}, 0.08)`, `rgba(${spec.borderDarkRgb}, 0.10)`),
				"--dsw-alias-border-inverted": mode("rgba(255, 255, 255, 0.24)", "rgba(255, 255, 255, 0.24)"),
				"--dsw-alias-border-inverted2": mode("rgba(255, 255, 255, 0.16)", "rgba(255, 255, 255, 0.16)"),
				"--dsw-alias-border-l1": mode(`rgba(${spec.shadowRgb}, 0.08)`, `rgba(${spec.borderDarkRgb}, 0.10)`),
				"--dsw-alias-border-l2": mode(`rgba(${spec.shadowRgb}, 0.14)`, `rgba(${spec.borderDarkRgb}, 0.16)`),
				"--dsw-alias-border-l2-darkmode-thin": mode(`rgba(${spec.shadowRgb}, 0.14)`, `rgba(${spec.borderDarkRgb}, 0.12)`),
				"--dsw-alias-border-l3": mode(`rgba(${spec.shadowRgb}, 0.20)`, `rgba(${spec.borderDarkRgb}, 0.24)`),
				"--dsw-alias-border-l4": mode(`rgba(${spec.shadowRgb}, 0.28)`, `rgba(${spec.borderDarkRgb}, 0.32)`),
				"--dsw-alias-brand-primary": mode(spec.accent, spec.nightAccent),
				"--dsw-alias-brand-primary-invert": mode("#ffffff", spec.nightBase),
				"--dsw-alias-brand-primary-new-colorprimary-new-color": mode(spec.accent, spec.nightAccent),
				"--dsw-alias-brand-text": mode(spec.accentHover, spec.nightAccent),
				"--dsw-alias-button-contrast-fill": mode(spec.ink, spec.nightInk),
				"--dsw-alias-button-elevated-fill": mode("rgba(255, 255, 255, 0.96)", `rgba(${nightLayer2Rgb}, 0.94)`),
				"--dsw-alias-button-floating-fill": mode("rgba(255, 255, 255, 0.96)", `rgba(${nightLayer3Rgb}, 0.94)`),
				"--dsw-alias-button-floating-hover": mode(`rgba(${layer2Rgb}, 0.96)`, `rgba(${nightLayer3Rgb}, 0.96)`),
				"--dsw-alias-button-ghost-active-border": mode(spec.accent, spec.nightAccent),
				"--dsw-alias-button-ghost-active-fill": mode(`rgba(${spec.accentRgb}, 0.12)`, `rgba(${spec.nightAccentRgb}, 0.18)`),
				"--dsw-alias-button-ghost-active-hover": mode(`rgba(${spec.accentRgb}, 0.07)`, `rgba(${spec.nightAccentRgb}, 0.10)`),
				"--dsw-alias-button-info-fill": mode(spec.accent, spec.accent),
				"--dsw-alias-button-info-hover": mode(spec.accentHover, spec.nightAccent),
				"--dsw-alias-button-primary-dimmed": mode(`rgba(${spec.accentRgb}, 0.12)`, `rgba(${spec.nightAccentRgb}, 0.18)`),
				"--dsw-alias-button-primary-fill": mode(spec.accent, spec.accent),
				"--dsw-alias-button-primary-hover": mode(spec.accentHover, spec.nightAccent),
				"--dsw-alias-button-tool-bar-fill": mode(`rgba(${spec.shadowRgb}, 0.14)`, `rgba(${spec.borderDarkRgb}, 0.20)`),
				"--dsw-alias-button-tool-bar-fill-invisible": mode(`rgba(${spec.shadowRgb}, 0.10)`, `rgba(${spec.borderDarkRgb}, 0.14)`),
				"--dsw-alias-button-tool-bar-hover": mode(`rgba(${spec.shadowRgb}, 0.20)`, `rgba(${spec.borderDarkRgb}, 0.28)`),
				"--dsw-alias-interactive-bg-active": mode(`rgba(${spec.accentRgb}, 0.12)`, `rgba(${spec.nightAccentRgb}, 0.14)`),
				"--dsw-alias-interactive-bg-hover": mode(`rgba(${spec.accentRgb}, 0.06)`, `rgba(${spec.nightAccentRgb}, 0.08)`),
				"--dsw-alias-interactive-bg-hover-accent": mode(`rgba(${spec.accentRgb}, 0.10)`, `rgba(${spec.nightAccentRgb}, 0.16)`),
				"--dsw-alias-interactive-bg-hover-danger": mode("rgba(244, 63, 94, 0.07)", "rgba(251, 113, 133, 0.14)"),
				"--dsw-alias-interactive-bg-hover-solid": mode(`rgba(${layer2Rgb}, 0.96)`, `rgba(${nightLayer3Rgb}, 0.96)`),
				"--dsw-alias-label-caption": mode(spec.inkCaption, spec.nightInkCaption),
				"--dsw-alias-label-dimmed": mode(spec.inkDimmed, spec.nightInkDimmed),
				"--dsw-alias-label-primary": mode(spec.ink, spec.nightInk),
				"--dsw-alias-label-primary-bluish": mode(spec.inkBluish, spec.nightAccent),
				"--dsw-alias-label-primary-dimmed": mode(spec.inkSecondary, spec.nightInkSecondary),
				"--dsw-alias-label-primary-foreground": mode("#ffffff", spec.nightBase),
				"--dsw-alias-label-primary-inverted": mode("#ffffff", spec.nightLayer1),
				"--dsw-alias-label-secondary": mode(spec.inkSecondary, spec.nightInkSecondary),
				"--dsw-alias-label-tertiary": mode(spec.inkTertiary, spec.nightInkTertiary),
				"--dsw-alias-markdown-citation": mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
				"--dsw-alias-markdown-code-block": mode(`rgba(${canvasRgb}, 0.90)`, `rgba(${nightLayer1Rgb}, 0.86)`),
				"--dsw-alias-markdown-code-block-banner": mode(`rgba(${layer3Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
				"--dsw-alias-markdown-code-segment-selected": mode("rgba(255, 255, 255, 0.96)", `rgba(${nightLayer3Rgb}, 0.94)`),
				"--dsw-alias-markdown-code-segment-unselected": mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
				"--dsw-alias-markdown-inline-code": mode(`rgba(${layer3Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
				"--dsw-alias-markdown-placeholder": mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
				"--dsw-alias-markdown-tag": mode(`rgba(${layer3Rgb}, 0.90)`, `rgba(${nightLayer3Rgb}, 0.94)`),
				"--dsw-alias-scrollbar-bg-l1": mode(`rgba(${spec.shadowRgb}, 0.22)`, `rgba(${spec.borderDarkRgb}, 0.18)`),
				"--dsw-alias-scrollbar-bg-l2": mode(`rgba(${spec.shadowRgb}, 0.26)`, `rgba(${spec.borderDarkRgb}, 0.20)`),
				"--dsw-alias-scrollbar-hover-l1": mode(`rgba(${spec.shadowRgb}, 0.40)`, `rgba(${spec.borderDarkRgb}, 0.34)`),
				"--dsw-alias-scrollbar-hover-l2": mode(`rgba(${spec.shadowRgb}, 0.44)`, `rgba(${spec.borderDarkRgb}, 0.36)`),
				"--dsw-alias-state-business-primary": mode(spec.accent, spec.nightAccent),
				"--dsw-alias-state-business-tertiary": mode(spec.accentSoft, spec.nightAccentSoft),
				"--dsw-alias-state-error-primary": mode(spec.errorLight, spec.errorDark),
				"--dsw-alias-state-error-secondary": mode(spec.errorDark, spec.nightAccent),
				"--dsw-alias-state-success-primary": mode(spec.successLight, spec.successDark),
				"--dsw-alias-state-success-secondary": mode(spec.successDark, spec.nightAccent),
				"--dsw-alias-state-success-tertiary": mode(spec.successTertiaryLight, spec.successTertiaryDark),
				"--dsw-alias-state-warn-label": mode(spec.warnLight, spec.warnDark),
				"--dsw-alias-state-warn-primary": mode(spec.warnLight, spec.warnDark),
				"--dsw-alias-state-warn-secondary": mode(spec.warnDark, spec.nightAccent),
				"--dsw-alias-state-warn-tertiary": mode(spec.warnTertiaryLight, spec.warnTertiaryDark),
				"--dsw-alias-toast-bg": mode(spec.toastLight, spec.toastDark),
				"--dsw-alias-tooltip-bg": mode(spec.toastLight, spec.toastDark),
				"--dsw-specific-bubble": mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer1Rgb}, 0.86)`),
				"--dsw-specific-bubble-highlight": mode(`rgba(${layer3Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
				"--dsw-specific-input-major": mode("rgba(255, 255, 255, 0.96)", `rgba(${nightLayer1Rgb}, 0.94)`),
				"--dsw-specific-login-input": mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
				"--dsw-specific-menu": mode("rgba(255, 255, 255, 0.96)", `rgba(${nightLayer2Rgb}, 0.94)`),
				"--dsw-specific-selector": mode(`rgba(${layer2Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
				"--dsw-specific-sidebar-fill": mode(spec.sidebar, spec.nightSidebar),
				"--dsw-specific-sidebar-nav-item-active": mode(spec.sidebarActive, spec.nightSidebarActive),
				"--dsw-specific-sidebar-nav-item-active-accent": mode(spec.accent, spec.nightAccent),
				"--dsw-specific-sidebar-nav-item-hover": mode(spec.sidebarHover, spec.nightSidebarHover),
				"--dsw-specific-tip": mode(`rgba(${layer3Rgb}, 0.90)`, `rgba(${nightLayer2Rgb}, 0.86)`),
				"--dsw-shadow-lv1": mode(`0 2px 10px 0 rgba(${spec.shadowRgb}, 0.10)`, `0 2px 12px 0 rgba(${spec.shadowRgb}, 0.55)`),
				"--dsw-shadow-lv1-blur": mode(`0 6px 24px 0 rgba(${spec.shadowRgb}, 0.14)`, `0 6px 28px 0 rgba(${spec.shadowRgb}, 0.65)`),
				"--dsw-shadow-lv2": mode(`0 6px 24px 0 rgba(${spec.shadowRgb}, 0.14), 0 2px 8px 0 rgba(${spec.shadowRgb}, 0.08)`, `0 8px 32px 0 rgba(${spec.shadowRgb}, 0.65), 0 2px 8px 0 rgba(${spec.shadowRgb}, 0.45)`),
				"--dsw-shadow-lv3": mode(`0 12px 40px 0 rgba(${spec.shadowRgb}, 0.20), 0 4px 12px 0 rgba(${spec.shadowRgb}, 0.10)`, `0 16px 48px 0 rgba(${spec.shadowRgb}, 0.75), 0 4px 12px 0 rgba(${spec.shadowRgb}, 0.55)`),
				"--dsw-linear-gradient-think": mode(`linear-gradient(180deg, ${spec.canvas} 20.19%, rgba(255, 255, 255, 0) 100%)`, `linear-gradient(180deg, ${spec.nightLayer1} 20.19%, rgba(0, 0, 0, 0) 100%)`)
			};
		}
		const sky = {
			"--dsw-alias-bg-base": mode("rgba(232, 242, 251, 0.40)", "rgba(10, 22, 40, 0.55)"),
			"--dsw-alias-bg-layer-1": mode("rgba(255, 255, 255, 0.86)", "rgba(16, 35, 61, 0.78)"),
			"--dsw-alias-bg-layer-2": mode("rgba(242, 248, 253, 0.82)", "rgba(21, 46, 77, 0.74)"),
			"--dsw-alias-bg-layer-3": mode("rgba(228, 238, 248, 0.78)", "rgba(26, 58, 97, 0.70)"),
			"--dsw-alias-bg-mask-1": mode("rgba(8, 28, 48, 0.30)", "rgba(0, 8, 20, 0.60)"),
			"--dsw-alias-bg-mask-2": mode("rgba(8, 28, 48, 0.16)", "rgba(0, 8, 20, 0.32)"),
			"--dsw-alias-bg-mask-3": mode("rgba(8, 28, 48, 0.50)", "rgba(0, 8, 20, 0.72)"),
			"--dsw-alias-bg-mask-photo": mode("rgba(6, 20, 36, 0.88)", "rgba(0, 6, 16, 0.90)"),
			"--dsw-alias-bg-mask-drop": mode("rgba(232, 242, 251, 0.78)", "rgba(16, 35, 61, 0.78)"),
			"--dsw-alias-bg-module-platform": mode("rgba(238, 246, 252, 0.90)", "rgba(21, 46, 77, 0.86)"),
			"--dsw-alias-bg-multi-select": mode("rgba(238, 246, 252, 0.90)", "rgba(21, 46, 77, 0.86)"),
			"--dsw-alias-bg-overlay": mode("rgba(255, 255, 255, 0.96)", "rgba(18, 41, 66, 0.94)"),
			"--dsw-alias-bg-skeleton": mode("rgba(14, 90, 160, 0.08)", "rgba(148, 197, 255, 0.10)"),
			"--dsw-alias-border-inverted": mode("rgba(232, 242, 251, 0.24)", "rgba(232, 242, 251, 0.24)"),
			"--dsw-alias-border-inverted2": mode("rgba(232, 242, 251, 0.16)", "rgba(232, 242, 251, 0.16)"),
			"--dsw-alias-border-l1": mode("rgba(14, 90, 160, 0.08)", "rgba(148, 197, 255, 0.10)"),
			"--dsw-alias-border-l2": mode("rgba(14, 90, 160, 0.14)", "rgba(148, 197, 255, 0.16)"),
			"--dsw-alias-border-l2-darkmode-thin": mode("rgba(14, 90, 160, 0.14)", "rgba(148, 197, 255, 0.12)"),
			"--dsw-alias-border-l3": mode("rgba(14, 90, 160, 0.20)", "rgba(148, 197, 255, 0.24)"),
			"--dsw-alias-border-l4": mode("rgba(14, 90, 160, 0.28)", "rgba(148, 197, 255, 0.32)"),
			"--dsw-alias-brand-primary": mode("#0ea5e9", "#38bdf8"),
			"--dsw-alias-brand-primary-invert": mode("#ffffff", "#081120"),
			"--dsw-alias-brand-primary-new-colorprimary-new-color": mode("#0ea5e9", "#38bdf8"),
			"--dsw-alias-brand-text": mode("#0284c7", "#38bdf8"),
			"--dsw-alias-button-contrast-fill": mode("#0b2a4a", "#e6f1fb"),
			"--dsw-alias-button-elevated-fill": mode("rgba(255, 255, 255, 0.96)", "rgba(21, 46, 77, 0.94)"),
			"--dsw-alias-button-floating-fill": mode("rgba(255, 255, 255, 0.96)", "rgba(26, 58, 97, 0.94)"),
			"--dsw-alias-button-floating-hover": mode("#eef6fc", "#21436e"),
			"--dsw-alias-button-ghost-active-border": mode("#0ea5e9", "#38bdf8"),
			"--dsw-alias-button-ghost-active-fill": mode("rgba(14, 165, 233, 0.12)", "rgba(56, 189, 248, 0.18)"),
			"--dsw-alias-button-ghost-active-hover": mode("rgba(14, 165, 233, 0.07)", "rgba(56, 189, 248, 0.10)"),
			"--dsw-alias-button-info-fill": mode("#0ea5e9", "#0ea5e9"),
			"--dsw-alias-button-info-hover": mode("#0284c7", "#38bdf8"),
			"--dsw-alias-button-primary-dimmed": mode("rgba(14, 165, 233, 0.12)", "rgba(56, 189, 248, 0.18)"),
			"--dsw-alias-button-primary-fill": mode("#0ea5e9", "#0ea5e9"),
			"--dsw-alias-button-primary-hover": mode("#0284c7", "#38bdf8"),
			"--dsw-alias-button-tool-bar-fill": mode("rgba(14, 90, 160, 0.14)", "rgba(148, 197, 255, 0.20)"),
			"--dsw-alias-button-tool-bar-fill-invisible": mode("rgba(14, 90, 160, 0.10)", "rgba(148, 197, 255, 0.14)"),
			"--dsw-alias-button-tool-bar-hover": mode("rgba(14, 90, 160, 0.20)", "rgba(148, 197, 255, 0.28)"),
			"--dsw-alias-interactive-bg-active": mode("rgba(14, 165, 233, 0.12)", "rgba(56, 189, 248, 0.14)"),
			"--dsw-alias-interactive-bg-hover": mode("rgba(14, 165, 233, 0.06)", "rgba(56, 189, 248, 0.08)"),
			"--dsw-alias-interactive-bg-hover-accent": mode("rgba(14, 165, 233, 0.10)", "rgba(56, 189, 248, 0.16)"),
			"--dsw-alias-interactive-bg-hover-danger": mode("rgba(244, 63, 94, 0.07)", "rgba(251, 113, 133, 0.14)"),
			"--dsw-alias-interactive-bg-hover-solid": mode("#eef6fc", "#21436e"),
			"--dsw-alias-label-caption": mode("#6b8aa8", "#6d8fae"),
			"--dsw-alias-label-dimmed": mode("#a9c4dc", "#3d5a78"),
			"--dsw-alias-label-primary": mode("#0b2a4a", "#e6f1fb"),
			"--dsw-alias-label-primary-bluish": mode("#0284c7", "#7dd3fc"),
			"--dsw-alias-label-primary-dimmed": mode("#1e3a5f", "#c3d9ec"),
			"--dsw-alias-label-primary-foreground": mode("#ffffff", "#081120"),
			"--dsw-alias-label-primary-inverted": mode("#ffffff", "#10233d"),
			"--dsw-alias-label-secondary": mode("#3d5a78", "#9db8d6"),
			"--dsw-alias-label-tertiary": mode("#54749a", "#7598ba"),
			"--dsw-alias-markdown-citation": mode("rgba(238, 246, 252, 0.90)", "rgba(18, 41, 66, 0.86)"),
			"--dsw-alias-markdown-code-block": mode("rgba(240, 247, 253, 0.90)", "rgba(14, 31, 54, 0.86)"),
			"--dsw-alias-markdown-code-block-banner": mode("#e4eef8", "#152e4d"),
			"--dsw-alias-markdown-code-segment-selected": mode("#ffffff", "#1a3a61"),
			"--dsw-alias-markdown-code-segment-unselected": mode("#eef6fc", "#152e4d"),
			"--dsw-alias-markdown-inline-code": mode("rgba(228, 238, 248, 0.90)", "rgba(21, 46, 77, 0.86)"),
			"--dsw-alias-markdown-placeholder": mode("#eef6fc", "#152e4d"),
			"--dsw-alias-markdown-tag": mode("#e4eef8", "#1a3a61"),
			"--dsw-alias-scrollbar-bg-l1": mode("rgba(56, 132, 199, 0.22)", "rgba(148, 197, 255, 0.18)"),
			"--dsw-alias-scrollbar-bg-l2": mode("rgba(56, 132, 199, 0.26)", "rgba(148, 197, 255, 0.20)"),
			"--dsw-alias-scrollbar-hover-l1": mode("rgba(56, 132, 199, 0.40)", "rgba(148, 197, 255, 0.34)"),
			"--dsw-alias-scrollbar-hover-l2": mode("rgba(56, 132, 199, 0.44)", "rgba(148, 197, 255, 0.36)"),
			"--dsw-alias-state-business-primary": mode("#0ea5e9", "#38bdf8"),
			"--dsw-alias-state-business-tertiary": mode("#e0f2fe", "#12314e"),
			"--dsw-alias-state-error-primary": mode("#f43f5e", "#fb7185"),
			"--dsw-alias-state-error-secondary": mode("#fb7185", "#fda4af"),
			"--dsw-alias-state-success-primary": mode("#10b981", "#34d399"),
			"--dsw-alias-state-success-secondary": mode("#34d399", "#5eead4"),
			"--dsw-alias-state-success-tertiary": mode("#e6faf2", "#123a30"),
			"--dsw-alias-state-warn-label": mode("#b45309", "#fbbf24"),
			"--dsw-alias-state-warn-primary": mode("#f59e0b", "#fbbf24"),
			"--dsw-alias-state-warn-secondary": mode("#fbbf24", "#fcd34d"),
			"--dsw-alias-state-warn-tertiary": mode("#fef5e7", "#3a2f10"),
			"--dsw-alias-toast-bg": mode("#1e3a5f", "#152e4d"),
			"--dsw-alias-tooltip-bg": mode("#1e3a5f", "#152e4d"),
			"--dsw-specific-bubble": mode("rgba(238, 246, 252, 0.90)", "rgba(18, 41, 66, 0.86)"),
			"--dsw-specific-bubble-highlight": mode("#e4eef8", "#152e4d"),
			"--dsw-specific-input-major": mode("rgba(255, 255, 255, 0.96)", "rgba(16, 35, 61, 0.94)"),
			"--dsw-specific-login-input": mode("rgba(238, 246, 252, 0.90)", "rgba(21, 46, 77, 0.86)"),
			"--dsw-specific-menu": mode("rgba(255, 255, 255, 0.96)", "rgba(21, 46, 77, 0.94)"),
			"--dsw-specific-selector": mode("rgba(238, 246, 252, 0.90)", "rgba(21, 46, 77, 0.86)"),
			"--dsw-specific-sidebar-fill": mode("#dfeefb", "#081120"),
			"--dsw-specific-sidebar-nav-item-active": mode("#cfe6f8", "#12294a"),
			"--dsw-specific-sidebar-nav-item-active-accent": mode("#0ea5e9", "#38bdf8"),
			"--dsw-specific-sidebar-nav-item-hover": mode("#d6e9f9", "#0e1f36"),
			"--dsw-specific-tip": mode("rgba(228, 238, 248, 0.90)", "rgba(18, 41, 66, 0.86)"),
			"--dsw-shadow-lv1": mode("0 2px 10px 0 rgba(14, 60, 110, 0.10)", "0 2px 12px 0 rgba(0, 8, 20, 0.55)"),
			"--dsw-shadow-lv1-blur": mode("0 6px 24px 0 rgba(14, 60, 110, 0.14)", "0 6px 28px 0 rgba(0, 8, 20, 0.65)"),
			"--dsw-shadow-lv2": mode("0 6px 24px 0 rgba(14, 60, 110, 0.14), 0 2px 8px 0 rgba(14, 60, 110, 0.08)", "0 8px 32px 0 rgba(0, 8, 20, 0.65), 0 2px 8px 0 rgba(0, 8, 20, 0.45)"),
			"--dsw-shadow-lv3": mode("0 12px 40px 0 rgba(14, 60, 110, 0.20), 0 4px 12px 0 rgba(14, 60, 110, 0.10)", "0 16px 48px 0 rgba(0, 8, 20, 0.75), 0 4px 12px 0 rgba(0, 8, 20, 0.55)"),
			"--dsw-linear-gradient-think": mode("linear-gradient(180deg, #dceefc 20.19%, rgba(220, 238, 252, 0) 100%)", "linear-gradient(180deg, #0e1f36 20.19%, rgba(14, 31, 54, 0) 100%)")
		};
		const BACKDROPS = {
			red: atmosphere("#7a0f24", "#e11d48", "#fda4af", "<ellipse cx=\"160\" cy=\"470\" rx=\"300\" ry=\"70\" fill=\"#fda4af\" opacity=\"0.28\"/><ellipse cx=\"600\" cy=\"520\" rx=\"360\" ry=\"80\" fill=\"#fb7185\" opacity=\"0.22\"/>"),
			orange: atmosphere("#7c2d12", "#ea580c", "#fdba74", "<circle cx=\"620\" cy=\"150\" r=\"110\" fill=\"#fff7ed\" opacity=\"0.55\"/><ellipse cx=\"200\" cy=\"500\" rx=\"320\" ry=\"70\" fill=\"#fdba74\" opacity=\"0.25\"/>"),
			amber: atmosphere("#713f12", "#d97706", "#fde68a", "<circle cx=\"600\" cy=\"170\" r=\"130\" fill=\"#fef3c7\" opacity=\"0.5\"/><rect x=\"0\" y=\"470\" width=\"800\" height=\"130\" fill=\"#fde68a\" opacity=\"0.3\"/>"),
			emerald: atmosphere("#064e3b", "#059669", "#a7f3d0", "<rect x=\"70\" y=\"0\" width=\"26\" height=\"600\" fill=\"#a7f3d0\" opacity=\"0.14\"/><rect x=\"200\" y=\"0\" width=\"40\" height=\"600\" fill=\"#a7f3d0\" opacity=\"0.10\"/><rect x=\"600\" y=\"0\" width=\"30\" height=\"600\" fill=\"#a7f3d0\" opacity=\"0.12\"/>"),
			teal: atmosphere("#134e4a", "#0d9488", "#99f6e4", "<path d=\"M0 430 Q 200 400 400 430 T 800 430 V 600 H 0 Z\" fill=\"#99f6e4\" opacity=\"0.18\"/><path d=\"M0 490 Q 240 460 480 490 T 800 490 V 600 H 0 Z\" fill=\"#99f6e4\" opacity=\"0.14\"/>"),
			sky: atmosphere("#0c4a6e", "#0ea5e9", "#e0f2fe", "<ellipse cx=\"200\" cy=\"140\" rx=\"150\" ry=\"46\" fill=\"#ffffff\" opacity=\"0.5\"/><ellipse cx=\"290\" cy=\"160\" rx=\"110\" ry=\"34\" fill=\"#ffffff\" opacity=\"0.4\"/><ellipse cx=\"640\" cy=\"220\" rx=\"170\" ry=\"50\" fill=\"#ffffff\" opacity=\"0.35\"/>"),
			violet: atmosphere("#4c1d95", "#7c3aed", "#ddd6fe", "<circle cx=\"120\" cy=\"110\" r=\"2.5\" fill=\"#ffffff\" opacity=\"0.8\"/><circle cx=\"330\" cy=\"70\" r=\"2\" fill=\"#ffffff\" opacity=\"0.7\"/><circle cx=\"540\" cy=\"150\" r=\"2.5\" fill=\"#ffffff\" opacity=\"0.75\"/><circle cx=\"700\" cy=\"90\" r=\"2\" fill=\"#ffffff\" opacity=\"0.8\"/><circle cx=\"240\" cy=\"220\" r=\"1.5\" fill=\"#ffffff\" opacity=\"0.6\"/><circle cx=\"660\" cy=\"280\" r=\"1.5\" fill=\"#ffffff\" opacity=\"0.55\"/>")
		};
		/** 红 · 绯霞 — sunset rose: lacquer red, deep crimson ink, rose night. */
		const red = buildSpectrum({
			canvas: "#fdf0f1",
			layer2: "#fbe8ea",
			layer3: "#f7dde0",
			ink: "#3d0a14",
			inkSecondary: "#7f3b48",
			inkTertiary: "#99606c",
			inkDimmed: "#c9a6ae",
			inkCaption: "#a97f88",
			inkBluish: "#be123c",
			accent: "#e11d48",
			accentHover: "#be123c",
			accentRgb: "225, 29, 72",
			accentSoft: "#fde4e8",
			nightBase: "#1b0a0f",
			nightLayer1: "#251019",
			nightLayer2: "#2f1520",
			nightLayer3: "#3a1a26",
			nightInk: "#fde8ec",
			nightInkSecondary: "#d9a8b4",
			nightInkTertiary: "#b98a97",
			nightInkDimmed: "#5a2a33",
			nightInkCaption: "#7d4a55",
			nightAccent: "#fb7185",
			nightAccentHover: "#fda4af",
			nightAccentRgb: "251, 113, 133",
			nightAccentSoft: "#34111c",
			sidebar: "#fbe3e6",
			sidebarActive: "#f6d2d8",
			sidebarHover: "#f8dade",
			nightSidebar: "#130609",
			nightSidebarActive: "#2a121a",
			nightSidebarHover: "#1f0d13",
			shadowRgb: "61, 10, 20",
			borderDarkRgb: "253, 164, 175",
			toastLight: "#3d0a14",
			toastDark: "#2f1520",
			errorLight: "#e11d48",
			errorDark: "#fb7185",
			successLight: "#0f9d58",
			successDark: "#34d399",
			warnLight: "#d97706",
			warnDark: "#fbbf24",
			successTertiaryLight: "#e7f9f0",
			successTertiaryDark: "#123a28",
			warnTertiaryLight: "#fef5e7",
			warnTertiaryDark: "#3a2f10"
		});
		/** 橙 · 晨橘 — citrus sunrise: tangerine, burnt-orange ink, ember night. */
		const orange = buildSpectrum({
			canvas: "#fdf2e6",
			layer2: "#fbead6",
			layer3: "#f8e0c4",
			ink: "#431407",
			inkSecondary: "#8a4b2b",
			inkTertiary: "#a3694a",
			inkDimmed: "#d2b49a",
			inkCaption: "#b3876d",
			inkBluish: "#c2410c",
			accent: "#ea580c",
			accentHover: "#c2410c",
			accentRgb: "234, 88, 12",
			accentSoft: "#fee9d6",
			nightBase: "#1c0f05",
			nightLayer1: "#261307",
			nightLayer2: "#301809",
			nightLayer3: "#3a1d0b",
			nightInk: "#fdeedd",
			nightInkSecondary: "#d8b296",
			nightInkTertiary: "#b89072",
			nightInkDimmed: "#5c2f14",
			nightInkCaption: "#7f4724",
			nightAccent: "#fb923c",
			nightAccentHover: "#fdba74",
			nightAccentRgb: "251, 146, 60",
			nightAccentSoft: "#33200e",
			sidebar: "#fbe3cd",
			sidebarActive: "#f7d4b2",
			sidebarHover: "#f9dcbe",
			nightSidebar: "#140a04",
			nightSidebarActive: "#2c1608",
			nightSidebarHover: "#201107",
			shadowRgb: "67, 20, 7",
			borderDarkRgb: "253, 186, 116",
			toastLight: "#431407",
			toastDark: "#301809",
			errorLight: "#dc2626",
			errorDark: "#f87171",
			successLight: "#16a34a",
			successDark: "#4ade80",
			warnLight: "#ea580c",
			warnDark: "#fb923c",
			successTertiaryLight: "#e7f9ef",
			successTertiaryDark: "#123a26",
			warnTertiaryLight: "#fdf0e2",
			warnTertiaryDark: "#3a250e"
		});
		/** 黄 · 暖阳 — warm sun: harvest gold, dark umber ink, candlelit night. */
		const amber = buildSpectrum({
			canvas: "#fdf7e6",
			layer2: "#fbf0d2",
			layer3: "#f8e9bf",
			ink: "#42280a",
			inkSecondary: "#7c5a28",
			inkTertiary: "#97753f",
			inkDimmed: "#cdb685",
			inkCaption: "#ad9460",
			inkBluish: "#b45309",
			accent: "#d97706",
			accentHover: "#b45309",
			accentRgb: "217, 119, 6",
			accentSoft: "#fdf0d2",
			nightBase: "#1a1206",
			nightLayer1: "#241a09",
			nightLayer2: "#2e220c",
			nightLayer3: "#382a0f",
			nightInk: "#fdf3d7",
			nightInkSecondary: "#d6bc87",
			nightInkTertiary: "#b69c65",
			nightInkDimmed: "#59431c",
			nightInkCaption: "#7a612c",
			nightAccent: "#fbbf24",
			nightAccentHover: "#fcd34d",
			nightAccentRgb: "251, 191, 36",
			nightAccentSoft: "#332a10",
			sidebar: "#fbeed0",
			sidebarActive: "#f8e4b5",
			sidebarHover: "#fae9c2",
			nightSidebar: "#120c04",
			nightSidebarActive: "#2b1f0a",
			nightSidebarHover: "#1f1607",
			shadowRgb: "66, 40, 10",
			borderDarkRgb: "252, 211, 77",
			toastLight: "#42280a",
			toastDark: "#2e220c",
			errorLight: "#dc2626",
			errorDark: "#f87171",
			successLight: "#16a34a",
			successDark: "#4ade80",
			warnLight: "#b45309",
			warnDark: "#fbbf24",
			successTertiaryLight: "#e7f9ef",
			successTertiaryDark: "#123a26",
			warnTertiaryLight: "#fdf3de",
			warnTertiaryDark: "#3a2c0d"
		});
		/** 绿 · 翡翠 — jade: emerald, forest ink, midnight green. */
		const emerald = buildSpectrum({
			canvas: "#ecfaf2",
			layer2: "#dcf5e7",
			layer3: "#ccefd9",
			ink: "#052e1d",
			inkSecondary: "#2f6b4f",
			inkTertiary: "#4b8267",
			inkDimmed: "#a3c8b4",
			inkCaption: "#82b398",
			inkBluish: "#047857",
			accent: "#059669",
			accentHover: "#047857",
			accentRgb: "5, 150, 105",
			accentSoft: "#dcf5e7",
			nightBase: "#07170e",
			nightLayer1: "#0a1f13",
			nightLayer2: "#0d2718",
			nightLayer3: "#102f1d",
			nightInk: "#e5f8ee",
			nightInkSecondary: "#a8d4bc",
			nightInkTertiary: "#87b89d",
			nightInkDimmed: "#27422f",
			nightInkCaption: "#3c5f46",
			nightAccent: "#34d399",
			nightAccentHover: "#5eead4",
			nightAccentRgb: "52, 211, 153",
			nightAccentSoft: "#0d2f20",
			sidebar: "#d9f2e4",
			sidebarActive: "#c4e9d4",
			sidebarHover: "#cfeedd",
			nightSidebar: "#050f09",
			nightSidebarActive: "#0c2416",
			nightSidebarHover: "#081a10",
			shadowRgb: "5, 46, 29",
			borderDarkRgb: "110, 231, 183",
			toastLight: "#052e1d",
			toastDark: "#0d2718",
			errorLight: "#dc2626",
			errorDark: "#f87171",
			successLight: "#059669",
			successDark: "#34d399",
			warnLight: "#d97706",
			warnDark: "#fbbf24",
			successTertiaryLight: "#ddf7e9",
			successTertiaryDark: "#0e3222",
			warnTertiaryLight: "#fdf3de",
			warnTertiaryDark: "#3a2c0d"
		});
		/** 青 · 青瓷 — celadon: teal glaze, deep teal ink, deep-water night. */
		const teal = buildSpectrum({
			canvas: "#ecfaf8",
			layer2: "#d9f3f0",
			layer3: "#c6ece8",
			ink: "#042f2e",
			inkSecondary: "#2b6a66",
			inkTertiary: "#47847f",
			inkDimmed: "#a0c9c5",
			inkCaption: "#7fb0ab",
			inkBluish: "#0f766e",
			accent: "#0d9488",
			accentHover: "#0f766e",
			accentRgb: "13, 148, 136",
			accentSoft: "#d9f3f0",
			nightBase: "#06181a",
			nightLayer1: "#081f21",
			nightLayer2: "#0a2729",
			nightLayer3: "#0c2f31",
			nightInk: "#e2f7f4",
			nightInkSecondary: "#a5d6d1",
			nightInkTertiary: "#84bab4",
			nightInkDimmed: "#234a46",
			nightInkCaption: "#356b66",
			nightAccent: "#2dd4bf",
			nightAccentHover: "#5eead4",
			nightAccentRgb: "45, 212, 191",
			nightAccentSoft: "#0c302c",
			sidebar: "#d5f1ed",
			sidebarActive: "#c0e8e3",
			sidebarHover: "#cbece8",
			nightSidebar: "#041013",
			nightSidebarActive: "#0a2426",
			nightSidebarHover: "#071a1c",
			shadowRgb: "4, 47, 46",
			borderDarkRgb: "94, 234, 212",
			toastLight: "#042f2e",
			toastDark: "#0a2729",
			errorLight: "#dc2626",
			errorDark: "#f87171",
			successLight: "#0d9488",
			successDark: "#2dd4bf",
			warnLight: "#d97706",
			warnDark: "#fbbf24",
			successTertiaryLight: "#d8f5f1",
			successTertiaryDark: "#0c322e",
			warnTertiaryLight: "#fdf3de",
			warnTertiaryDark: "#3a2c0d"
		});
		/** 紫 · 暮紫 — twilight: violet dusk, deep violet ink, night-violet sky. */
		const violet = buildSpectrum({
			canvas: "#f6f0fd",
			layer2: "#efe3fb",
			layer3: "#e8d6f8",
			ink: "#2e1065",
			inkSecondary: "#62439c",
			inkTertiary: "#7d62b0",
			inkDimmed: "#c2aede",
			inkCaption: "#a18cc9",
			inkBluish: "#6d28d9",
			accent: "#7c3aed",
			accentHover: "#6d28d9",
			accentRgb: "124, 58, 237",
			accentSoft: "#efe3fb",
			nightBase: "#140b26",
			nightLayer1: "#1b1030",
			nightLayer2: "#22153a",
			nightLayer3: "#291a44",
			nightInk: "#f1e8fd",
			nightInkSecondary: "#c4aedc",
			nightInkTertiary: "#a58cbe",
			nightInkDimmed: "#3a2a55",
			nightInkCaption: "#54436f",
			nightAccent: "#a78bfa",
			nightAccentHover: "#c4b5fd",
			nightAccentRgb: "167, 139, 250",
			nightAccentSoft: "#251540",
			sidebar: "#ece0fb",
			sidebarActive: "#dfccf7",
			sidebarHover: "#e5d6f9",
			nightSidebar: "#0e081b",
			nightSidebarActive: "#211240",
			nightSidebarHover: "#171028",
			shadowRgb: "46, 16, 101",
			borderDarkRgb: "196, 181, 253",
			toastLight: "#2e1065",
			toastDark: "#22153a",
			errorLight: "#dc2626",
			errorDark: "#f87171",
			successLight: "#16a34a",
			successDark: "#4ade80",
			warnLight: "#d97706",
			warnDark: "#fbbf24",
			successTertiaryLight: "#e7f9ef",
			successTertiaryDark: "#123a26",
			warnTertiaryLight: "#fdf3de",
			warnTertiaryDark: "#3a2c0d"
		});
		/** Built-in style presets, in spectral order. */
		const SKIN_PRESETS = [
			{
				id: "red",
				label: "红 · 绯霞",
				description: "胭脂红全域浸染：晚霞画布、深绯墨文字、夜空暗色，错误红即主题色",
				overrides: red,
				background: BACKDROPS.red
			},
			{
				id: "orange",
				label: "橙 · 晨橘",
				description: "柑橘日出：暖橙画布、焦糖墨文字、余烬夜色，警告橙即主题色",
				overrides: orange,
				background: BACKDROPS.orange
			},
			{
				id: "amber",
				label: "黄 · 暖阳",
				description: "丰收金：奶油金画布、深褐墨文字、烛光夜色",
				overrides: amber,
				background: BACKDROPS.amber
			},
			{
				id: "emerald",
				label: "绿 · 翡翠",
				description: "翡翠竹林：青绿画布、森林墨文字、午夜绿夜色，成功绿即主题色",
				overrides: emerald,
				background: BACKDROPS.emerald
			},
			{
				id: "teal",
				label: "青 · 青瓷",
				description: "青瓷釉色：湖青画布、深潭墨文字、深水夜色",
				overrides: teal,
				background: BACKDROPS.teal
			},
			{
				id: "sky",
				label: "天空蓝",
				description: "全域浸蓝：亮色是晴空与云层（蓝白画布、深海蓝文字、蓝色边框云影），暗色是夜空（深藏蓝 + 月白），侧边栏如天顶更深一档",
				overrides: sky,
				background: BACKDROPS.sky
			},
			{
				id: "violet",
				label: "紫 · 暮紫",
				description: "暮色紫罗兰：薰衣草画布、深紫墨文字、夜紫天色",
				overrides: violet,
				background: BACKDROPS.violet
			}
		];
		/** Longest edge of the compressed result. */
		const MAX_EDGE = 1920;
		/** JPEG quality for the re-encode. */
		const JPEG_QUALITY = .82;
		/**
		* Compress one picked image file into a JPEG data URI.
		* @param file - the picked file (image/*).
		* @returns the compressed data URI ready for `applyBackground`.
		* @throws on oversize, non-image, or decode failure.
		*/
		async function compressBackdropImage(file) {
			if (file.size > 5242880) throw new Error("图片超过 5MB，请换一张小一点的");
			if (!file.type.startsWith("image/")) throw new Error("请选择图片文件");
			const image = await loadImage(await readAsDataUrl(file));
			const scale = Math.min(1, MAX_EDGE / Math.max(image.naturalWidth, image.naturalHeight));
			const width = Math.max(1, Math.round(image.naturalWidth * scale));
			const height = Math.max(1, Math.round(image.naturalHeight * scale));
			const canvas = document.createElement("canvas");
			canvas.width = width;
			canvas.height = height;
			const context = canvas.getContext("2d");
			if (context === null) throw new Error("当前浏览器无法处理图片");
			context.drawImage(image, 0, 0, width, height);
			const dataUrl = canvas.toDataURL("image/jpeg", JPEG_QUALITY);
			if (!dataUrl.startsWith("data:image/jpeg")) throw new Error("图片压缩失败，请换一张图片");
			return dataUrl;
		}
		function readAsDataUrl(file) {
			return new Promise((resolve, reject) => {
				const reader = new FileReader();
				reader.onload = () => {
					const value = reader.result;
					if (typeof value === "string") resolve(value);
					else reject(/* @__PURE__ */ new Error("图片读取失败"));
				};
				reader.onerror = () => {
					reject(/* @__PURE__ */ new Error("图片读取失败"));
				};
				reader.readAsDataURL(file);
			});
		}
		function loadImage(source) {
			return new Promise((resolve, reject) => {
				const image = new Image();
				image.onload = () => {
					resolve(image);
				};
				image.onerror = () => {
					reject(/* @__PURE__ */ new Error("图片解码失败，请换一张图片"));
				};
				image.src = source;
			});
		}
		//#endregion
		//#region src/client/skin-studio.tsx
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
		const GROUPS = [
			{
				key: "alias",
				label: "语义 Alias"
			},
			{
				key: "specific",
				label: "组件 Specific"
			},
			{
				key: "static",
				label: "色板 Static"
			},
			{
				key: "other",
				label: "其他 Other"
			}
		];
		const HEX_RE = /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
		/** Curated palette for quick try-on swatches (brand + states + neutrals). */
		const PRESET_COLORS = [
			"#4176e6",
			"#679efe",
			"#5686fe",
			"#ef4444",
			"#f25a5a",
			"#f59e0b",
			"#dd8629",
			"#eab308",
			"#22c55e",
			"#4ed17e",
			"#06b6d4",
			"#3b82f6",
			"#8b5cf6",
			"#a855f7",
			"#ec4899",
			"#f472b6",
			"#ffffff",
			"#f5f5f5",
			"#e5e5e5",
			"#9ca3af",
			"#52525b",
			"#292929",
			"#0f0f0f",
			"#000000"
		];
		/** Whether a CSS value can paint a solid color swatch. */
		function isColorValue(value) {
			if (typeof value !== "string" || value === "") return false;
			if (HEX_RE.test(value)) return true;
			return /^(rgb|rgba|hsl|hsla|oklch|oklab|color)\(/.test(value);
		}
		/** Trim to the color-input contract (#rrggbb); fallback black when not hex. */
		function toColorInput(value) {
			if (typeof value !== "string") return "#000000";
			const v = value.trim();
			return /^#[0-9a-fA-F]{6}$/.test(v) ? v : "#000000";
		}
		/**
		* Render the sample card for one token: the property the token drives is
		* painted with the current effective value (background / text / border /
		* shadow / filter), so authors SEE what they edit instead of reading hex.
		*/
		function previewStyle(token, current) {
			const name = token.name;
			if (name.includes("shadow")) return { boxShadow: current };
			if (name.includes("blur")) return { filter: current };
			if (name.includes("border")) return {
				border: `2px solid ${current}`,
				background: "transparent"
			};
			if (name.includes("-label")) return {
				background: "var(--dsw-alias-bg-layer-1)",
				color: current
			};
			if (name.includes("scrollbar")) return { background: `linear-gradient(to right, ${current}, ${current})` };
			return { background: current };
		}
		function previewText(token) {
			const name = token.name;
			if (name.includes("-label")) return "示例文字 Aa";
			if (name.includes("border")) return "边框";
			if (name.includes("shadow")) return "阴影";
			if (name.includes("blur")) return "模糊";
			return "";
		}
		function SkinStudioPanel(props) {
			const { studio } = props;
			const [query, setQuery] = (0, react.useState)("");
			const [tab, setTab] = (0, react.useState)("alias");
			const [expanded, setExpanded] = (0, react.useState)(null);
			const [version, setVersion] = (0, react.useState)(0);
			const [trialVersion, setTrialVersion] = (0, react.useState)(0);
			const [durableVersion, setDurableVersion] = (0, react.useState)(0);
			const [note, setNote] = (0, react.useState)("");
			const [uploading, setUploading] = (0, react.useState)(false);
			const fileInputRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				const offTheme = studio.subscribe(() => {
					setVersion((v) => v + 1);
				});
				const offTrial = studio.subscribeTrial(() => {
					setTrialVersion((v) => v + 1);
				});
				const offDurable = studio.subscribeSaved(() => {
					setDurableVersion((v) => v + 1);
				});
				return () => {
					offTheme();
					offTrial();
					offDurable();
				};
			}, [studio]);
			const filtered = (0, react.useMemo)(() => {
				const needle = query.trim().toLowerCase();
				return studio.tokens.filter((token) => {
					if (tab === "dynamic" ? !token.dynamic : token.dynamic || token.group !== tab) return false;
					if (needle === "") return true;
					return token.name.toLowerCase().includes(needle) || token.zh.toLowerCase().includes(needle) || token.description.toLowerCase().includes(needle) || token.usedBy.some((label) => label.toLowerCase().includes(needle));
				});
			}, [
				studio.tokens,
				query,
				tab,
				version
			]);
			const trial = studio.getTrial();
			const trialCount = Object.keys(trial).length;
			const savedCount = Object.keys(studio.getSaved()).length;
			const themes = studio.getThemes();
			const snapshot = studio.snapshot();
			const activeTheme = snapshot.active.id;
			const edit = (name, scheme, value, base) => {
				const current = studio.getTrial();
				studio.setTrial({
					...current,
					[name]: {
						...base,
						[scheme]: value
					}
				});
			};
			/** Apply one preset color to BOTH schemes (sync-apply row). */
			const applySwatch = (name, color, base) => {
				const current = studio.getTrial();
				studio.setTrial({
					...current,
					[name]: {
						...base,
						light: color,
						dark: color
					}
				});
			};
			const resetToken = (name) => {
				const next = { ...studio.getTrial() };
				delete next[name];
				studio.setTrial(next);
			};
			const flash = (text) => {
				setNote(text);
				window.setTimeout(() => {
					setNote("");
				}, 3e3);
			};
			const exportObject = () => ({
				name: "skin-lab-trial",
				overrides: trial
			});
			const copyJson = () => {
				const text = JSON.stringify(exportObject(), null, 2);
				const done = () => {
					flash("已复制到剪贴板");
				};
				const fail = () => {
					flash("复制失败，请手动选择文本");
				};
				if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, fail);
				else fail();
			};
			const downloadJson = () => {
				const text = JSON.stringify(exportObject(), null, 2);
				const blob = new Blob([text], { type: "application/json" });
				const url = URL.createObjectURL(blob);
				const link = document.createElement("a");
				link.href = url;
				link.download = "skin-lab-trial.json";
				link.click();
				URL.revokeObjectURL(url);
				flash("已下载 skin-lab-trial.json");
			};
			const save = () => {
				if (trialCount === 0) {
					flash("先试穿至少一个 token 再保存");
					return;
				}
				studio.save(trial).then(() => {
					flash("已保存为皮肤：刷新页面、重启 dsh 后仍会生效");
				});
			};
			/** Apply one built-in preset: saves it as the durable skin; the backdrop
			* follows only while the lock is off (locked = keep the user's backdrop). */
			const applyPreset = (presetId) => {
				const preset = SKIN_PRESETS.find((p) => p.id === presetId);
				if (preset === void 0) return;
				studio.save(preset.overrides).then(() => {
					if (studio.getBackdropLocked()) {
						flash(`已应用「${preset.label}」——背景图已锁定，保持当前背景`);
						return;
					}
					studio.applyBackground(preset.background).then(() => {
						flash(`已应用「${preset.label}」——配色 + 背景图已保存，跟随明暗切换，刷新后仍在`);
					});
				});
			};
			/** Restore the official look: drop the saved skin, backdrop, lock and draft. */
			const restoreOfficial = () => {
				studio.resetTrial();
				studio.clearSaved().then(() => {
					studio.applyBackground("").then(() => {
						studio.setBackdropLocked(false).then(() => {
							flash("已恢复官方外观");
						});
					});
				});
			};
			/** Pick a local image, compress it, and store it as the durable custom backdrop. */
			const pickBackdrop = (event) => {
				const file = event.target.files?.[0];
				event.target.value = "";
				if (file === void 0) return;
				setUploading(true);
				compressBackdropImage(file).then((dataUrl) => {
					return studio.setCustomBackdrop(dataUrl);
				}).then(() => {
					flash("自定义背景已应用并保存——背景图已自动锁定，切换主题不会覆盖");
				}).catch((error) => {
					flash(error instanceof Error ? error.message : "背景图处理失败");
				}).finally(() => {
					setUploading(false);
				});
			};
			const backdropLocked = studio.getBackdropLocked();
			/** Is the painted backdrop a custom upload (not one of the built-ins)? */
			const isCustomBackdrop = (() => {
				const current = studio.getBackground();
				if (current === "") return false;
				return !SKIN_PRESETS.some((p) => p.background === current);
			})();
			/** The preset currently applied (exact match against the saved layer). */
			const appliedPresetId = (() => {
				const savedJson = JSON.stringify(studio.getSaved());
				return SKIN_PRESETS.find((p) => JSON.stringify(p.overrides) === savedJson)?.id;
			})();
			const clearSaved = () => {
				studio.clearSaved().then(() => {
					flash("已清除保存的皮肤，恢复官方外观");
				});
			};
			const freeze = () => {
				if (trialCount === 0) {
					flash("先试穿至少一个 token 再固化");
					return;
				}
				const scheme = snapshot.active.colorScheme;
				const tokens = {};
				for (const [name, modes] of Object.entries(trial)) tokens[name] = modes[scheme];
				studio.freezeTheme(scheme, tokens).then((id) => {
					flash(`已固化主题「${id}」，点清单里的「应用」即可切换（持久有效）`);
				});
			};
			const renderEditor = (token) => {
				const modes = {
					light: trial[token.name]?.light ?? (token.light !== "" ? token.light : studio.getCurrent(token.name)),
					dark: trial[token.name]?.dark ?? (token.dark !== "" ? token.dark : studio.getCurrent(token.name))
				};
				const current = studio.getCurrent(token.name);
				const field = (scheme) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ss-field",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "ss-fieldLabel",
						children: scheme === "light" ? "☀ 亮色 Light" : "☾ 暗色 Dark"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ss-fieldRow",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "color",
							className: "ss-colorInput",
							value: toColorInput(modes[scheme]),
							onChange: (event) => {
								edit(token.name, scheme, event.target.value, modes);
							},
							"aria-label": `${token.name} ${scheme}`
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "text",
							className: "ss-textInput",
							value: modes[scheme],
							onChange: (event) => {
								edit(token.name, scheme, event.target.value, modes);
							},
							spellCheck: false
						})]
					})]
				});
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ss-editor",
					children: [
						field("light"),
						field("dark"),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ss-preview",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ss-fieldLabel",
								children: "效果预览"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ss-previewCard",
								style: previewStyle(token, current),
								children: previewText(token)
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ss-editorActions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ss-note",
								children: "试穿草稿持续生效，直到「全部还原」或刷新页面"
							}), trial[token.name] !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ss-btn",
								onClick: () => {
									resetToken(token.name);
								},
								children: "还原此 token"
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ss-paletteRow",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ss-fieldLabel",
								children: "同步套色（亮暗同值）"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ss-palette",
								children: PRESET_COLORS.map((color) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ss-paletteDot",
									style: { background: color },
									title: color,
									"aria-label": `套色 ${color}`,
									onClick: () => {
										applySwatch(token.name, color, modes);
									}
								}, color))
							})]
						})
					]
				});
			};
			const renderRow = (token) => {
				const current = studio.getCurrent(token.name);
				const color = isColorValue(current) ? current : "";
				const trialed = trial[token.name];
				const pairDot = (scheme, value) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "ss-pair",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "ss-pairDot",
						style: isColorValue(value) ? { backgroundColor: value } : void 0
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "ss-pairLabel",
						children: scheme === "light" ? "L" : "D"
					})]
				});
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ss-row",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ss-rowMain",
						onClick: () => {
							setExpanded(expanded === token.name ? null : token.name);
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: color === "" ? "ss-swatch ss-swatchMuted" : "ss-swatch",
								style: color === "" ? void 0 : { backgroundColor: color }
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "ss-tokenMeta",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "ss-tokenName",
										children: token.name
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "ss-tokenDesc",
										children: token.zh
									}),
									token.usedBy.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "ss-modules",
										children: [token.usedBy.slice(0, 3).map((label) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ss-moduleChip",
											children: label
										}, label)), token.usedBy.length > 3 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "ss-moduleChip",
											children: ["+", token.usedBy.length - 3]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "ss-rowValue",
								children: [
									pairDot("light", trialed ? trialed.light : token.light),
									pairDot("dark", trialed ? trialed.dark : token.dark),
									trialed !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ss-trialMark",
										children: "试穿"
									})
								]
							})
						]
					}), expanded === token.name && renderEditor(token)]
				}, token.name);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				"data-skin-studio": "",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ss-toolbar",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "text",
								className: "ss-search",
								placeholder: "搜索 token、中文描述或模块…",
								value: query,
								onChange: (event) => {
									setQuery(event.target.value);
								}
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "ss-status",
								children: ["试穿", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ss-badge",
									children: trialCount
								})]
							}),
							savedCount > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "ss-status",
								children: [
									"已保存",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ss-badge ss-badgeSaved",
										children: savedCount
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ss-btn",
										onClick: clearSaved,
										children: "清除"
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ss-btn",
								disabled: trialCount === 0,
								onClick: () => {
									studio.resetTrial();
								},
								children: "全部还原"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ss-btn ss-btnPrimary",
								disabled: trialCount === 0,
								onClick: save,
								children: "保存为皮肤"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ss-btn",
								disabled: trialCount === 0,
								onClick: copyJson,
								children: "复制 JSON"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ss-btn",
								disabled: trialCount === 0,
								onClick: downloadJson,
								children: "下载 JSON"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ss-btn",
								disabled: trialCount === 0,
								onClick: freeze,
								children: "固化为主题"
							}),
							note !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ss-noteOk",
								children: note
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ss-presets",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "ss-fieldLabel",
							children: "风格预设 · 一键换肤（配色 + 背景图，应用即持久保存，跟随明暗切换）"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ss-presetRow",
							children: [
								SKIN_PRESETS.map((preset) => {
									const base = preset.overrides["--dsw-alias-bg-base"];
									const brand = preset.overrides["--dsw-alias-brand-primary"];
									const label = preset.overrides["--dsw-alias-label-primary"];
									const applied = appliedPresetId === preset.id;
									return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: applied ? "ss-presetCard ss-presetApplied" : "ss-presetCard",
										onClick: () => {
											applyPreset(preset.id);
										},
										children: [
											applied && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "ss-presetBadge",
												children: "✓"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "ss-presetBackdrop",
												style: { backgroundImage: `url("${preset.background}")` }
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "ss-presetBody",
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: "ss-presetSwatches",
														children: [
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: { background: base.light } }),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: { background: brand.light } }),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: { background: label.light } }),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: { background: base.dark } }),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: { background: brand.dark } })
														]
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: "ss-presetName",
														children: [preset.label, applied && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: "ss-presetCheck",
															children: "✓ 已应用"
														})]
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "ss-presetDesc",
														children: preset.description
													})
												]
											})
										]
									}, preset.id);
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ss-presetCard ss-presetOfficial",
									onClick: restoreOfficial,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "ss-presetBody",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "ss-presetSwatches",
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: { background: "#ffffff" } }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: { background: "#4176e6" } }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: { background: "#111111" } }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: { background: "#151517" } }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: { background: "#679efe" } })
												]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "ss-presetName",
												children: "恢复官方"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "ss-presetDesc",
												children: "清除已保存的皮肤、背景图与试穿草稿，回到 DSH 默认外观"
											})
										]
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: isCustomBackdrop ? "ss-presetCard ss-presetApplied" : "ss-presetCard ss-presetOfficial",
									onClick: () => {
										fileInputRef.current?.click();
									},
									disabled: uploading,
									children: [
										isCustomBackdrop && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ss-presetBadge",
											children: "✓"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ss-presetBackdrop",
											style: isCustomBackdrop ? { backgroundImage: `url("${studio.getBackground()}")` } : { backgroundImage: "none" },
											children: isCustomBackdrop ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "ss-uploadHint",
												children: "＋"
											})
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "ss-presetBody",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
													className: "ss-presetName",
													children: ["自定义背景", isCustomBackdrop && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "ss-presetCheck",
														children: "✓ 使用中"
													})]
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
													className: "ss-lockRow",
													onClick: (event) => {
														event.stopPropagation();
													},
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
														type: "checkbox",
														className: "ss-lockCheck",
														checked: backdropLocked,
														onChange: (event) => {
															studio.setBackdropLocked(event.target.checked).then(() => {
																flash(event.target.checked ? "已开启背景锁定：切换主题不再更换背景" : "已关闭背景锁定：切换主题将使用主题自带背景");
															});
														}
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "背景锁定" })]
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "ss-presetDesc",
													children: uploading ? "正在压缩…" : backdropLocked ? "已锁定：切换任何主题都保持当前背景；关闭锁定后主题会带回自带背景" : "选一张本地图片（≤5MB），自动压缩到 1920px，上传后自动锁定"
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									ref: fileInputRef,
									type: "file",
									accept: "image/*",
									style: { display: "none" },
									onChange: pickBackdrop
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ss-tabs",
						children: [GROUPS.map((group) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: tab === group.key ? "ss-tab ss-tabActive" : "ss-tab",
							onClick: () => {
								setTab(group.key);
							},
							children: group.label
						}, group.key)), studio.tokens.some((t) => t.dynamic) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: tab === "dynamic" ? "ss-tab ss-tabActive" : "ss-tab",
							onClick: () => {
								setTab("dynamic");
							},
							children: "动态 Dynamic"
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ss-list",
						style: { marginTop: 8 },
						children: filtered.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "ss-empty",
							children: "没有匹配的 token"
						}) : filtered.map(renderRow)
					}),
					themes.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ss-frozenList",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ss-fieldLabel",
								children: "已固化的主题（持久 · 在此应用 / 恢复官方）"
							}),
							themes.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ss-frozenRow",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ss-frozenId",
										children: entry.id
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ss-moduleChip",
										children: entry.colorScheme === "light" ? "☀ 亮色基底" : "☾ 暗色基底"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "ss-moduleChip",
										children: [Object.keys(entry.tokens).length, " 个 token"]
									}),
									activeTheme === entry.id ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ss-moduleChip",
										children: "✓ 当前应用"
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ss-btn ss-btnPrimary",
										onClick: () => {
											studio.applyTheme(entry.id);
											flash("已应用，切换设置节即可看到全局效果");
										},
										children: "应用"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ss-btn",
										onClick: () => {
											studio.removeTheme(entry.id).then(() => {
												flash("已移除主题");
											});
										},
										children: "移除"
									})
								]
							}, entry.id)),
							activeTheme.startsWith("skin-lab-") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ss-btn",
								onClick: () => {
									studio.resetTheme();
									flash("已恢复官方外观");
								},
								children: "恢复官方外观"
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ss-hint",
						children: [
							"提示：点击 token 行展开编辑器——左侧修改亮/暗值即时试穿，中间预览卡显示实际渲染样子，下方色板一键同步套色。",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: "试穿草稿" }),
							"：持续生效直到「全部还原」或刷新页面，切换设置节 / 关闭设置面板都不会丢失；",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: "保存为皮肤" }),
							"：持久化 override 层，刷新、重启 dsh 后自动重新应用（跟随明暗切换）；",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: "固化为主题" }),
							"：按当前明暗模式生成一个真正的可选主题，持久有效，在本面板「应用 / 恢复官方」切换—— 官方外观页只提供内置明暗选项，自定义主题的切换入口就在这里；",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: "复制 / 下载 JSON" }),
							"：用于分享或交给其他皮肤加载器。"
						]
					})
				]
			});
		}
		//#endregion
		//#region src/client/token-catalog.generated.ts
		const TOKEN_CATALOG = [
			{
				"name": "--dsw-alias-bg-base",
				"group": "alias",
				"description": "Application base background.",
				"zh": "应用基础背景（全局底色）",
				"usedBy": [
					"对话区",
					"工具卡片",
					"应用外壳",
					"技能",
					"整体布局",
					"目标",
					"轨迹"
				],
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-950)"
			},
			{
				"name": "--dsw-alias-bg-layer-1",
				"group": "alias",
				"description": "Primary raised surface background.",
				"zh": "一级浮层表面（卡片、面板底）",
				"usedBy": [
					"子智能体",
					"设置",
					"设置",
					"轨迹",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-875)"
			},
			{
				"name": "--dsw-alias-bg-layer-2",
				"group": "alias",
				"description": "Secondary nested surface background.",
				"zh": "二级嵌套表面（内嵌区域底）",
				"usedBy": [
					"目录选择",
					"设置",
					"设置",
					"轨迹",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-bg-layer-3",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "三级嵌套表面（深层区域底）",
				"usedBy": [
					"主题外观",
					"设置",
					"设置",
					"轨迹",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-bg-mask-1",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "遮罩（强）",
				"usedBy": ["设置", "附件"],
				"light": "rgba(0, 0, 0, 0.24)",
				"dark": "rgba(0, 0, 0, 0.5)"
			},
			{
				"name": "--dsw-alias-bg-mask-2",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "遮罩（弱）",
				"usedBy": [],
				"light": "rgba(0, 0, 0, 0.12)",
				"dark": "rgba(0, 0, 0, 0.2)"
			},
			{
				"name": "--dsw-alias-bg-mask-3",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "遮罩（中）",
				"usedBy": [],
				"light": "rgba(0, 0, 0, 0.48)",
				"dark": "rgba(0, 0, 0, 0.48)"
			},
			{
				"name": "--dsw-alias-bg-mask-drop",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "下拉面板毛玻璃底",
				"usedBy": ["附件"],
				"light": "rgba(255, 255, 255, 0.7)",
				"dark": "rgba(39, 39, 48, 0.7)"
			},
			{
				"name": "--dsw-alias-bg-mask-photo",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "图片遮罩",
				"usedBy": [],
				"light": "rgba(0, 0, 0, 0.88)",
				"dark": "rgba(0, 0, 0, 0.88)"
			},
			{
				"name": "--dsw-alias-bg-module-platform",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "模块平台底色",
				"usedBy": [
					"主题外观",
					"对话区",
					"工作流",
					"权限预设",
					"模型选择",
					"用户提问",
					"设置",
					"设置",
					"设置",
					"轨迹",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-bluish-60)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-bg-multi-select",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "多选组件底色",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-60)",
				"dark": "var(--dsw-static-neutral-850)"
			},
			{
				"name": "--dsw-alias-bg-overlay",
				"group": "alias",
				"description": "Overlay and popover background.",
				"zh": "弹层/浮层背景（弹窗、菜单）",
				"usedBy": ["用户提问"],
				"light": "var(--dsw-static-neutral-bluish-150)",
				"dark": "var(--dsw-static-neutral-bluish-700)"
			},
			{
				"name": "--dsw-alias-bg-skeleton",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "骨架屏占位色",
				"usedBy": [],
				"light": "rgba(0, 0, 0, 0.04)",
				"dark": "rgba(255, 255, 255, 0.08)"
			},
			{
				"name": "--dsw-alias-border-inverted",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "反色边框（暗底上用）",
				"usedBy": [
					"命令面板",
					"对话区",
					"模型选择",
					"输入触发"
				],
				"light": "rgba(0, 0, 0, 0)",
				"dark": "rgba(255, 255, 255, 0.06)"
			},
			{
				"name": "--dsw-alias-border-inverted2",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "反色边框二级",
				"usedBy": [],
				"light": "rgba(0, 0, 0, 0)",
				"dark": "rgba(255, 255, 255, 0.08)"
			},
			{
				"name": "--dsw-alias-border-l1",
				"group": "alias",
				"description": "Primary subtle border.",
				"zh": "边框一级（最浅分隔线）",
				"usedBy": [
					"对话区",
					"工具卡片",
					"技能",
					"整体布局",
					"目标",
					"设置",
					"轨迹"
				],
				"light": "rgba(0, 0, 0, 0.04)",
				"dark": "rgba(255, 255, 255, 0.06)"
			},
			{
				"name": "--dsw-alias-border-l2",
				"group": "alias",
				"description": "Secondary stronger border.",
				"zh": "边框二级（常规边框）",
				"usedBy": [
					"主题外观",
					"侧边栏",
					"后台任务",
					"子智能体",
					"对话区",
					"工作区",
					"工具卡片",
					"应用外壳",
					"技能",
					"整体布局",
					"权限预设",
					"用户提问",
					"目录选择",
					"目标",
					"设置",
					"设置",
					"设置",
					"轨迹",
					"预设选择"
				],
				"light": "rgba(0, 0, 0, 0.1)",
				"dark": "rgba(255, 255, 255, 0.12)"
			},
			{
				"name": "--dsw-alias-border-l2-darkmode-thin",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "暗色细边框",
				"usedBy": [
					"对话区",
					"整体布局",
					"用户提问",
					"附件"
				],
				"light": "rgba(0, 0, 0, 0.1)",
				"dark": "rgba(255, 255, 255, 0.06)"
			},
			{
				"name": "--dsw-alias-border-l3",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "边框三级（强分隔）",
				"usedBy": [
					"产物交付",
					"对话区",
					"整体布局",
					"模型选择",
					"目录选择",
					"设置",
					"轨迹",
					"预设选择"
				],
				"light": "rgba(0, 0, 0, 0.12)",
				"dark": "rgba(255, 255, 255, 0.16)"
			},
			{
				"name": "--dsw-alias-border-l4",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "边框四级（最强）",
				"usedBy": ["对话区", "用户提问"],
				"light": "rgba(0, 0, 0, 0.16)",
				"dark": "rgba(255, 255, 255, 0.2)"
			},
			{
				"name": "--dsw-alias-brand-primary",
				"group": "alias",
				"description": "Primary brand accent.",
				"zh": "品牌主色（按钮主色、焦点环）",
				"usedBy": [
					"主题外观",
					"应用外壳",
					"设置",
					"设置",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-bluish-1000)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-brand-primary-invert",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "品牌主色反色",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-1000)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-brand-primary-new-colorprimary-new-color",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "品牌主色（新版规范）",
				"usedBy": ["轨迹"],
				"light": "rgb(65, 118, 230)",
				"dark": "var(--dsw-static-deepseek-450)"
			},
			{
				"name": "--dsw-alias-brand-text",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "品牌文字色",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-1000)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-button-contrast-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "高对比按钮填充",
				"usedBy": ["附件"],
				"light": "var(--dsw-static-neutral-bluish-700)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-button-elevated-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "悬浮按钮填充",
				"usedBy": ["侧边栏", "工作区"],
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-alias-button-floating-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "浮动按钮填充",
				"usedBy": ["对话区", "整体布局"],
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-button-floating-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "浮动按钮悬停",
				"usedBy": [
					"侧边栏",
					"对话区",
					"整体布局"
				],
				"light": "var(--dsw-static-neutral-bluish-75)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-button-ghost-active-border",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "幽灵按钮激活边框",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-500)",
				"dark": "var(--dsw-static-neutral-bluish-600)"
			},
			{
				"name": "--dsw-alias-button-ghost-active-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "幽灵按钮激活填充",
				"usedBy": ["轨迹"],
				"light": "var(--dsw-static-neutral-bluish-100)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-alias-button-ghost-active-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "幽灵按钮激活悬停",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-150)",
				"dark": "var(--dsw-static-neutral-bluish-700)"
			},
			{
				"name": "--dsw-alias-button-info-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "信息按钮填充（主操作）",
				"usedBy": [
					"对话区",
					"用户提问",
					"目录选择"
				],
				"light": "var(--dsw-static-deepseek-500)",
				"dark": "var(--dsw-static-deepseek-400)"
			},
			{
				"name": "--dsw-alias-button-info-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "信息按钮悬停",
				"usedBy": ["对话区"],
				"light": "var(--dsw-static-deepseek-400)",
				"dark": "var(--dsw-static-deepseek-500)"
			},
			{
				"name": "--dsw-alias-button-primary-dimmed",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "主按钮弱化态",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-100)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-alias-button-primary-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "主按钮填充",
				"usedBy": ["设置"],
				"light": "var(--dsw-alias-brand-primary)",
				"dark": "var(--dsw-alias-brand-primary)"
			},
			{
				"name": "--dsw-alias-button-primary-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "主按钮悬停",
				"usedBy": ["设置"],
				"light": "var(--dsw-static-neutral-bluish-750)",
				"dark": "var(--dsw-static-neutral-bluish-100)"
			},
			{
				"name": "--dsw-alias-button-tool-bar-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "工具条按钮填充",
				"usedBy": [],
				"light": "rgba(84, 85, 87, 0.5)",
				"dark": "rgba(84, 85, 87, 0.5)"
			},
			{
				"name": "--dsw-alias-button-tool-bar-fill-invisible",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "工具条按钮隐形填充",
				"usedBy": [],
				"light": "rgba(31, 31, 31, 0.36)",
				"dark": "rgba(31, 31, 31, 0.36)"
			},
			{
				"name": "--dsw-alias-button-tool-bar-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "工具条按钮悬停",
				"usedBy": [],
				"light": "rgba(84, 85, 87, 0.6)",
				"dark": "rgba(84, 85, 87, 0.6)"
			},
			{
				"name": "--dsw-alias-interactive-bg-active",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "交互激活背景（选中项）",
				"usedBy": ["目录选择", "轨迹"],
				"light": "rgba(38, 49, 72, 0.1)",
				"dark": "rgba(255, 255, 255, 0.14)"
			},
			{
				"name": "--dsw-alias-interactive-bg-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "交互悬停背景（通用）",
				"usedBy": [
					"主题外观",
					"产物交付",
					"侧边栏",
					"命令面板",
					"子智能体",
					"对话区",
					"工作区",
					"权限预设",
					"模型选择",
					"消息反馈",
					"用户提问",
					"目录选择",
					"目标",
					"设置",
					"设置",
					"设置",
					"轨迹",
					"输入触发",
					"附件",
					"预设选择"
				],
				"light": "rgba(38, 49, 72, 0.06)",
				"dark": "rgba(255, 255, 255, 0.08)"
			},
			{
				"name": "--dsw-alias-interactive-bg-hover-accent",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "交互悬停背景（强调）",
				"usedBy": [],
				"light": "rgba(38, 49, 72, 0.14)",
				"dark": "rgba(255, 255, 255, 0.24)"
			},
			{
				"name": "--dsw-alias-interactive-bg-hover-danger",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "交互悬停背景（危险操作）",
				"usedBy": [
					"对话区",
					"模型选择",
					"设置",
					"附件",
					"预设选择"
				],
				"light": "rgba(236, 19, 19, 0.05)",
				"dark": "rgba(242, 90, 90, 0.15)"
			},
			{
				"name": "--dsw-alias-interactive-bg-hover-solid",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "交互悬停背景（实底）",
				"usedBy": [
					"对话区",
					"工具卡片",
					"技能",
					"设置",
					"附件"
				],
				"light": "var(--dsw-static-neutral-bluish-75)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-label-caption",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "辅助说明文字",
				"usedBy": [
					"对话区",
					"工作区",
					"工具卡片",
					"技能",
					"模型选择",
					"用户提问",
					"目录选择",
					"目标",
					"轨迹",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-bluish-400)",
				"dark": "var(--dsw-static-neutral-bluish-600)"
			},
			{
				"name": "--dsw-alias-label-dimmed",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "弱化文字",
				"usedBy": [
					"子智能体",
					"对话区",
					"工作区",
					"模型选择",
					"用户提问",
					"设置",
					"设置",
					"轨迹",
					"输入触发",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-bluish-200)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-alias-label-primary",
				"group": "alias",
				"description": "Primary text color.",
				"zh": "主文字（标题、正文）",
				"usedBy": [
					"主题外观",
					"产物交付",
					"侧边栏",
					"后台任务",
					"命令面板",
					"子智能体",
					"对话区",
					"工作区",
					"工具卡片",
					"应用外壳",
					"技能",
					"权限预设",
					"模型选择",
					"消息反馈",
					"用户提问",
					"目录选择",
					"目标",
					"设置",
					"设置",
					"设置",
					"设置",
					"轨迹",
					"输入触发",
					"附件",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-bluish-1000)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-label-primary-bluish",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "主文字（偏蓝变体）",
				"usedBy": ["对话区"],
				"light": "var(--dsw-static-blue-900)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-label-primary-dimmed",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "主文字弱化",
				"usedBy": ["对话区", "目标"],
				"light": "var(--dsw-static-neutral-bluish-950)",
				"dark": "var(--dsw-static-neutral-bluish-100)"
			},
			{
				"name": "--dsw-alias-label-primary-foreground",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "主文字前景（深底上用）",
				"usedBy": ["用户提问", "设置"],
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-1000)"
			},
			{
				"name": "--dsw-alias-label-primary-inverted",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "主文字反色（深底上用）",
				"usedBy": ["附件"],
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-label-secondary",
				"group": "alias",
				"description": "Secondary text color.",
				"zh": "次级文字",
				"usedBy": [
					"产物交付",
					"侧边栏",
					"后台任务",
					"子智能体",
					"对话区",
					"工作区",
					"工作流",
					"工具卡片",
					"应用外壳",
					"技能",
					"模型选择",
					"消息反馈",
					"用户提问",
					"目录选择",
					"目标",
					"设置",
					"设置",
					"设置",
					"轨迹",
					"附件",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-bluish-700)",
				"dark": "var(--dsw-static-neutral-bluish-300)"
			},
			{
				"name": "--dsw-alias-label-tertiary",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "三级文字（最弱）",
				"usedBy": [
					"产物交付",
					"后台任务",
					"命令面板",
					"子智能体",
					"对话区",
					"工作区",
					"工作流",
					"工具卡片",
					"应用外壳",
					"技能",
					"权限预设",
					"模型选择",
					"消息反馈",
					"用户提问",
					"目录选择",
					"目标",
					"设置",
					"设置",
					"设置",
					"轨迹",
					"输入触发",
					"附件",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-bluish-600)",
				"dark": "var(--dsw-static-neutral-bluish-400)"
			},
			{
				"name": "--dsw-alias-markdown-citation",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "Markdown 引用块底",
				"usedBy": ["轨迹"],
				"light": "var(--dsw-static-neutral-bluish-100)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-markdown-code-block",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "代码块背景",
				"usedBy": [
					"主题外观",
					"对话区",
					"工具卡片",
					"技能",
					"轨迹"
				],
				"light": "var(--dsw-static-neutral-bluish-50)",
				"dark": "var(--dsw-static-neutral-bluish-900)"
			},
			{
				"name": "--dsw-alias-markdown-code-block-banner",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "代码块标题条",
				"usedBy": ["技能"],
				"light": "var(--dsw-static-neutral-bluish-50)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-markdown-code-segment-selected",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "代码分段（选中）",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-markdown-code-segment-unselected",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "代码分段（未选中）",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-75)",
				"dark": "var(--dsw-static-neutral-bluish-900)"
			},
			{
				"name": "--dsw-alias-markdown-inline-code",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "行内代码背景",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-100)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-markdown-placeholder",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "Markdown 占位符",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-60)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-markdown-tag",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "Markdown 标签",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-75)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-scrollbar-bg-l1",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "滚动条轨道",
				"usedBy": ["主题外观"],
				"light": "var(--dsw-static-neutral-200)",
				"dark": "var(--dsw-static-neutral-700)"
			},
			{
				"name": "--dsw-alias-scrollbar-bg-l2",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "滚动条轨道（内嵌）",
				"usedBy": [
					"侧边栏",
					"后台任务",
					"命令面板",
					"子智能体",
					"对话区",
					"模型选择",
					"用户提问",
					"目录选择",
					"设置",
					"设置",
					"轨迹",
					"输入触发",
					"附件",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-200)",
				"dark": "var(--dsw-static-neutral-600)"
			},
			{
				"name": "--dsw-alias-scrollbar-hover-l1",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "滚动条悬停",
				"usedBy": ["主题外观"],
				"light": "var(--dsw-static-neutral-300)",
				"dark": "var(--dsw-static-neutral-600)"
			},
			{
				"name": "--dsw-alias-scrollbar-hover-l2",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "滚动条悬停（内嵌）",
				"usedBy": [
					"侧边栏",
					"后台任务",
					"命令面板",
					"子智能体",
					"对话区",
					"模型选择",
					"用户提问",
					"目录选择",
					"设置",
					"设置",
					"轨迹",
					"输入触发",
					"附件",
					"预设选择"
				],
				"light": "var(--dsw-static-neutral-300)",
				"dark": "var(--dsw-static-neutral-550)"
			},
			{
				"name": "--dsw-alias-state-business-primary",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "业务状态主色（DeepSeek 蓝）",
				"usedBy": [
					"对话区",
					"工作区",
					"工作流",
					"工具卡片",
					"用户提问",
					"目标",
					"设置",
					"设置",
					"轨迹"
				],
				"light": "var(--dsw-static-deepseek-500)",
				"dark": "var(--dsw-static-deepseek-400)"
			},
			{
				"name": "--dsw-alias-state-business-tertiary",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "业务状态浅底",
				"usedBy": ["对话区", "轨迹"],
				"light": "var(--dsw-static-deepseek-100)",
				"dark": "var(--dsw-static-deepseek-800)"
			},
			{
				"name": "--dsw-alias-state-error-primary",
				"group": "alias",
				"description": "Primary error state color.",
				"zh": "错误状态主色",
				"usedBy": [
					"命令面板",
					"子智能体",
					"对话区",
					"工作区",
					"工具卡片",
					"技能",
					"模型选择",
					"用户提问",
					"目录选择",
					"目标",
					"计划模式",
					"设置",
					"设置",
					"设置",
					"轨迹",
					"预设选择"
				],
				"light": "var(--dsw-static-red-600)",
				"dark": "var(--dsw-static-red-400)"
			},
			{
				"name": "--dsw-alias-state-error-secondary",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "错误状态次色",
				"usedBy": ["轨迹"],
				"light": "var(--dsw-static-red-400)",
				"dark": "var(--dsw-static-red-400)"
			},
			{
				"name": "--dsw-alias-state-success-primary",
				"group": "alias",
				"description": "Primary success state color.",
				"zh": "成功状态主色",
				"usedBy": [
					"对话区",
					"设置",
					"设置",
					"轨迹"
				],
				"light": "var(--dsw-static-green-500)",
				"dark": "var(--dsw-static-green-500)"
			},
			{
				"name": "--dsw-alias-state-success-secondary",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "成功状态次色",
				"usedBy": [],
				"light": "var(--dsw-static-green-400)",
				"dark": "var(--dsw-static-green-400)"
			},
			{
				"name": "--dsw-alias-state-success-tertiary",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "成功状态浅底",
				"usedBy": ["轨迹"],
				"light": "var(--dsw-static-green-100)",
				"dark": "var(--dsw-static-green-900)"
			},
			{
				"name": "--dsw-alias-state-warn-label",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "警告文字色",
				"usedBy": [
					"对话区",
					"模型选择",
					"计划模式",
					"设置",
					"轨迹"
				],
				"light": "var(--dsw-static-amber-600)",
				"dark": "var(--dsw-static-amber-600)"
			},
			{
				"name": "--dsw-alias-state-warn-primary",
				"group": "alias",
				"description": "Primary warning state color.",
				"zh": "警告状态主色",
				"usedBy": [
					"对话区",
					"用户提问",
					"计划模式"
				],
				"light": "var(--dsw-static-amber-500)",
				"dark": "var(--dsw-static-amber-500)"
			},
			{
				"name": "--dsw-alias-state-warn-secondary",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "警告状态次色",
				"usedBy": ["对话区", "用户提问"],
				"light": "var(--dsw-static-amber-400)",
				"dark": "var(--dsw-static-amber-400)"
			},
			{
				"name": "--dsw-alias-state-warn-tertiary",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "警告状态浅底",
				"usedBy": [
					"对话区",
					"用户提问",
					"计划模式",
					"轨迹"
				],
				"light": "var(--dsw-static-amber-100)",
				"dark": "var(--dsw-static-amber-900)"
			},
			{
				"name": "--dsw-alias-toast-bg",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "Toast 通知底色",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-800)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-alias-tooltip-bg",
				"group": "alias",
				"description": "Semantic alias token.",
				"zh": "工具提示底色",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-850)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-linear-gradient-think",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"zh": "Typography, shadow or effect token.",
				"usedBy": [],
				"light": "linear-gradient(180deg, #fff 20.19%, rgba(255, 255, 255, 0) 100%)",
				"dark": "linear-gradient(180deg, #151517 20.19%, rgba(21, 21, 23, 0) 100%)"
			},
			{
				"name": "--dsw-linear-think-select",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"zh": "Typography, shadow or effect token.",
				"usedBy": [],
				"light": "linear-gradient(180deg, #f5f6f7 20.19%, rgba(245, 246, 247, 0) 100%)",
				"dark": "linear-gradient(180deg, #232325 20.19%, rgba(35, 35, 37, 0) 100%)"
			},
			{
				"name": "--dsw-mask-blur",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"zh": "Typography, shadow or effect token.",
				"usedBy": ["设置", "附件"],
				"light": "blur(2px)",
				"dark": "blur(2px)"
			},
			{
				"name": "--dsw-shadow-lv1",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"zh": "Typography, shadow or effect token.",
				"usedBy": ["设置"],
				"light": "0 2px 4px 0 rgba(0, 0, 0, 0.05)",
				"dark": "0 2px 4px 0 rgba(0, 0, 0, 0.05)"
			},
			{
				"name": "--dsw-shadow-lv1-blur",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"zh": "Typography, shadow or effect token.",
				"usedBy": [],
				"light": "0 4px 12px 0 rgba(0, 0, 0, 0.02)",
				"dark": "0 4px 12px 0 rgba(0, 0, 0, 0.02)"
			},
			{
				"name": "--dsw-shadow-lv2",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"zh": "Typography, shadow or effect token.",
				"usedBy": [
					"对话区",
					"用户提问",
					"轨迹",
					"附件"
				],
				"light": "0 4px 12px 0 rgba(0, 0, 0, 0.02), 0 2px 8px 0 rgba(0, 0, 0, 0.04)",
				"dark": "0 4px 12px 0 rgba(0, 0, 0, 0.02), 0 2px 8px 0 rgba(0, 0, 0, 0.04)"
			},
			{
				"name": "--dsw-shadow-lv3",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"zh": "Typography, shadow or effect token.",
				"usedBy": [
					"后台任务",
					"命令面板",
					"子智能体",
					"对话区",
					"模型选择",
					"设置",
					"输入触发",
					"附件"
				],
				"light": "0 0 1px 0 rgba(0, 0, 0, 0.2), 0 0 4px 0 rgba(0, 0, 0, 0.02), 0 12px 32px 0 rgba(0, 0, 0, 0.08);",
				"dark": "0 0 1px 0 rgba(0, 0, 0, 0.2), 0 0 4px 0 rgba(0, 0, 0, 0.02), 0 12px 32px 0 rgba(0, 0, 0, 0.08);"
			},
			{
				"name": "--dsw-specific-bubble",
				"group": "specific",
				"description": "Component-specific token.",
				"zh": "用户消息气泡底",
				"usedBy": ["对话区", "目标"],
				"light": "var(--dsw-static-deepseek-50)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-specific-bubble-highlight",
				"group": "specific",
				"description": "Component-specific token.",
				"zh": "用户消息气泡强调",
				"usedBy": [],
				"light": "var(--dsw-static-deepseek-200)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-specific-input-major",
				"group": "specific",
				"description": "Component-specific token.",
				"zh": "主输入框底色",
				"usedBy": [
					"对话区",
					"用户提问",
					"附件"
				],
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-specific-login-input",
				"group": "specific",
				"description": "Component-specific token.",
				"zh": "登录输入框底色",
				"usedBy": [],
				"light": "var(--dsw-static-neutral-bluish-50)",
				"dark": "var(--dsw-static-neutral-bluish-900)"
			},
			{
				"name": "--dsw-specific-menu",
				"group": "specific",
				"description": "Component-specific token.",
				"zh": "菜单面板底色",
				"usedBy": [
					"后台任务",
					"命令面板",
					"子智能体",
					"对话区",
					"模型选择",
					"输入触发"
				],
				"light": "var(--dsw-alias-bg-layer-3)",
				"dark": "var(--dsw-alias-bg-layer-3)"
			},
			{
				"name": "--dsw-specific-selector",
				"group": "specific",
				"description": "Component-specific token.",
				"zh": "选择器底色",
				"usedBy": ["对话区"],
				"light": "var(--dsw-static-neutral-bluish-60)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-specific-sidebar-fill",
				"group": "specific",
				"description": "Sidebar column and title-row background.",
				"zh": "侧边栏列与标题行背景",
				"usedBy": [
					"侧边栏",
					"工作区",
					"整体布局",
					"轨迹"
				],
				"light": "var(--dsw-static-neutral-bluish-50)",
				"dark": "var(--dsw-static-neutral-bluish-900)"
			},
			{
				"name": "--dsw-specific-sidebar-nav-item-active",
				"group": "specific",
				"description": "Component-specific token.",
				"zh": "侧边栏导航激活项",
				"usedBy": ["设置"],
				"light": "var(--dsw-static-neutral-bluish-100)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-specific-sidebar-nav-item-active-accent",
				"group": "specific",
				"description": "Component-specific token.",
				"zh": "侧边栏导航激活强调",
				"usedBy": ["用户提问"],
				"light": "var(--dsw-static-deepseek-100)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-specific-sidebar-nav-item-hover",
				"group": "specific",
				"description": "Component-specific token.",
				"zh": "侧边栏导航悬停",
				"usedBy": ["设置"],
				"light": "var(--dsw-static-neutral-bluish-75)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-specific-tip",
				"group": "specific",
				"description": "Component-specific token.",
				"zh": "提示区域底色",
				"usedBy": ["对话区", "目标"],
				"light": "var(--dsw-static-neutral-bluish-60)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-static-amber-100",
				"group": "static",
				"description": "Static palette color.",
				"zh": "琥珀（警告色系） 100 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(254, 245, 231)",
				"dark": "rgb(254, 245, 231)"
			},
			{
				"name": "--dsw-static-amber-400",
				"group": "static",
				"description": "Static palette color.",
				"zh": "琥珀（警告色系） 400 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(247, 173, 49)",
				"dark": "rgb(247, 173, 49)"
			},
			{
				"name": "--dsw-static-amber-500",
				"group": "static",
				"description": "Static palette color.",
				"zh": "琥珀（警告色系） 500 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(245, 158, 11)",
				"dark": "rgb(245, 158, 11)"
			},
			{
				"name": "--dsw-static-amber-600",
				"group": "static",
				"description": "Static palette color.",
				"zh": "琥珀（警告色系） 600 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(221, 134, 41)",
				"dark": "rgb(221, 134, 41)"
			},
			{
				"name": "--dsw-static-amber-900",
				"group": "static",
				"description": "Static palette color.",
				"zh": "琥珀（警告色系） 900 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(39, 36, 31)",
				"dark": "rgb(39, 36, 31)"
			},
			{
				"name": "--dsw-static-blue-100",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 100 阶",
				"usedBy": [],
				"light": "rgb(219, 234, 254)",
				"dark": "rgb(219, 234, 254)"
			},
			{
				"name": "--dsw-static-blue-300",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 300 阶",
				"usedBy": [],
				"light": "rgb(147, 197, 253)",
				"dark": "rgb(147, 197, 253)"
			},
			{
				"name": "--dsw-static-blue-400",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 400 阶",
				"usedBy": [],
				"light": "rgb(96, 165, 250)",
				"dark": "rgb(96, 165, 250)"
			},
			{
				"name": "--dsw-static-blue-450",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 450 阶",
				"usedBy": ["对话区"],
				"light": "rgb(77, 147, 248)",
				"dark": "rgb(77, 147, 248)"
			},
			{
				"name": "--dsw-static-blue-50",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 50 阶",
				"usedBy": [],
				"light": "rgb(239, 246, 255)",
				"dark": "rgb(239, 246, 255)"
			},
			{
				"name": "--dsw-static-blue-500",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 500 阶",
				"usedBy": ["轨迹"],
				"light": "rgb(59, 130, 246)",
				"dark": "rgb(59, 130, 246)"
			},
			{
				"name": "--dsw-static-blue-50p",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 50p 阶",
				"usedBy": [],
				"light": "rgb(234, 243, 255)",
				"dark": "rgb(234, 243, 255)"
			},
			{
				"name": "--dsw-static-blue-600",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 600 阶",
				"usedBy": [],
				"light": "rgb(37, 99, 235)",
				"dark": "rgb(37, 99, 235)"
			},
			{
				"name": "--dsw-static-blue-75",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 75 阶",
				"usedBy": [],
				"light": "rgb(229, 240, 255)",
				"dark": "rgb(229, 240, 255)"
			},
			{
				"name": "--dsw-static-blue-800",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 800 阶",
				"usedBy": [],
				"light": "rgb(30, 64, 175)",
				"dark": "rgb(30, 64, 175)"
			},
			{
				"name": "--dsw-static-blue-900",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 900 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(14, 48, 116)",
				"dark": "rgb(14, 48, 116)"
			},
			{
				"name": "--dsw-static-blue-950",
				"group": "static",
				"description": "Static palette color.",
				"zh": "蓝（品牌辅助色系） 950 阶",
				"usedBy": [],
				"light": "rgb(23, 37, 84)",
				"dark": "rgb(23, 37, 84)"
			},
			{
				"name": "--dsw-static-deepseek-100",
				"group": "static",
				"description": "Static palette color.",
				"zh": "DeepSeek 品牌色系 100 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(228, 237, 253)",
				"dark": "rgb(228, 237, 253)"
			},
			{
				"name": "--dsw-static-deepseek-200",
				"group": "static",
				"description": "Static palette color.",
				"zh": "DeepSeek 品牌色系 200 阶",
				"usedBy": ["主题外观", "对话区"],
				"light": "rgb(211, 226, 255)",
				"dark": "rgb(211, 226, 255)"
			},
			{
				"name": "--dsw-static-deepseek-300",
				"group": "static",
				"description": "Static palette color.",
				"zh": "DeepSeek 品牌色系 300 阶",
				"usedBy": [],
				"light": "rgb(183, 200, 254)",
				"dark": "rgb(183, 200, 254)"
			},
			{
				"name": "--dsw-static-deepseek-400",
				"group": "static",
				"description": "Static palette color.",
				"zh": "DeepSeek 品牌色系 400 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(103, 158, 254)",
				"dark": "rgb(103, 158, 254)"
			},
			{
				"name": "--dsw-static-deepseek-450",
				"group": "static",
				"description": "Static palette color.",
				"zh": "DeepSeek 品牌色系 450 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(86, 134, 254)",
				"dark": "rgb(86, 134, 254)"
			},
			{
				"name": "--dsw-static-deepseek-50",
				"group": "static",
				"description": "Static palette color.",
				"zh": "DeepSeek 品牌色系 50 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(237, 243, 254)",
				"dark": "rgb(237, 243, 254)"
			},
			{
				"name": "--dsw-static-deepseek-500",
				"group": "static",
				"description": "Static palette color.",
				"zh": "DeepSeek 品牌色系 500 阶",
				"usedBy": ["主题外观", "对话区"],
				"light": "rgb(65, 118, 230)",
				"dark": "rgb(65, 118, 230)"
			},
			{
				"name": "--dsw-static-deepseek-600",
				"group": "static",
				"description": "Static palette color.",
				"zh": "DeepSeek 品牌色系 600 阶",
				"usedBy": [],
				"light": "rgb(72, 104, 178)",
				"dark": "rgb(72, 104, 178)"
			},
			{
				"name": "--dsw-static-deepseek-700-delete",
				"group": "static",
				"description": "Static palette color.",
				"zh": "DeepSeek 品牌色系 700-delete 阶",
				"usedBy": [],
				"light": "rgb(47, 76, 143)",
				"dark": "rgb(47, 76, 143)"
			},
			{
				"name": "--dsw-static-deepseek-800",
				"group": "static",
				"description": "Static palette color.",
				"zh": "DeepSeek 品牌色系 800 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(52, 65, 91)",
				"dark": "rgb(52, 65, 91)"
			},
			{
				"name": "--dsw-static-deepseek-900",
				"group": "static",
				"description": "Static palette color.",
				"zh": "DeepSeek 品牌色系 900 阶",
				"usedBy": [],
				"light": "rgb(40, 49, 66)",
				"dark": "rgb(40, 49, 66)"
			},
			{
				"name": "--dsw-static-green-100",
				"group": "static",
				"description": "Static palette color.",
				"zh": "绿（成功色系） 100 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(230, 250, 237)",
				"dark": "rgb(230, 250, 237)"
			},
			{
				"name": "--dsw-static-green-400",
				"group": "static",
				"description": "Static palette color.",
				"zh": "绿（成功色系） 400 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(78, 209, 126)",
				"dark": "rgb(78, 209, 126)"
			},
			{
				"name": "--dsw-static-green-500",
				"group": "static",
				"description": "Static palette color.",
				"zh": "绿（成功色系） 500 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(34, 197, 94)",
				"dark": "rgb(34, 197, 94)"
			},
			{
				"name": "--dsw-static-green-900",
				"group": "static",
				"description": "Static palette color.",
				"zh": "绿（成功色系） 900 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(35, 60, 44)",
				"dark": "rgb(35, 60, 44)"
			},
			{
				"name": "--dsw-static-neutral-00",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 00 阶",
				"usedBy": [],
				"light": "rgb(255, 255, 255)",
				"dark": "rgb(255, 255, 255)"
			},
			{
				"name": "--dsw-static-neutral-100",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 100 阶",
				"usedBy": [],
				"light": "rgb(245, 245, 245)",
				"dark": "rgb(245, 245, 245)"
			},
			{
				"name": "--dsw-static-neutral-1000",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 1000 阶",
				"usedBy": [],
				"light": "rgb(0, 0, 0)",
				"dark": "rgb(0, 0, 0)"
			},
			{
				"name": "--dsw-static-neutral-150",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 150 阶",
				"usedBy": [],
				"light": "rgb(237, 237, 237)",
				"dark": "rgb(237, 237, 237)"
			},
			{
				"name": "--dsw-static-neutral-200",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 200 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(229, 229, 229)",
				"dark": "rgb(229, 229, 229)"
			},
			{
				"name": "--dsw-static-neutral-250",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 250 阶",
				"usedBy": [],
				"light": "rgb(220, 220, 220)",
				"dark": "rgb(220, 220, 220)"
			},
			{
				"name": "--dsw-static-neutral-300",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 300 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(212, 212, 212)",
				"dark": "rgb(212, 212, 212)"
			},
			{
				"name": "--dsw-static-neutral-400",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 400 阶",
				"usedBy": [],
				"light": "rgb(162, 164, 166)",
				"dark": "rgb(162, 164, 166)"
			},
			{
				"name": "--dsw-static-neutral-50",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 50 阶",
				"usedBy": [],
				"light": "rgb(250, 250, 250)",
				"dark": "rgb(250, 250, 250)"
			},
			{
				"name": "--dsw-static-neutral-500",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 500 阶",
				"usedBy": [],
				"light": "rgb(127, 130, 135)",
				"dark": "rgb(127, 130, 135)"
			},
			{
				"name": "--dsw-static-neutral-550",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 550 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(101, 103, 107)",
				"dark": "rgb(101, 103, 107)"
			},
			{
				"name": "--dsw-static-neutral-600",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 600 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(84, 85, 87)",
				"dark": "rgb(84, 85, 87)"
			},
			{
				"name": "--dsw-static-neutral-700",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 700 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(60, 60, 61)",
				"dark": "rgb(60, 60, 61)"
			},
			{
				"name": "--dsw-static-neutral-800",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 800 阶",
				"usedBy": [],
				"light": "rgb(41, 41, 41)",
				"dark": "rgb(41, 41, 41)"
			},
			{
				"name": "--dsw-static-neutral-850",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 850 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(33, 33, 35)",
				"dark": "rgb(33, 33, 35)"
			},
			{
				"name": "--dsw-static-neutral-900",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） 900 阶",
				"usedBy": [],
				"light": "rgb(15, 15, 15)",
				"dark": "rgb(15, 15, 15)"
			},
			{
				"name": "--dsw-static-neutral-bluish-00",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-00 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(255, 255, 255)",
				"dark": "rgb(255, 255, 255)"
			},
			{
				"name": "--dsw-static-neutral-bluish-100",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-100 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(235, 238, 242)",
				"dark": "rgb(235, 238, 242)"
			},
			{
				"name": "--dsw-static-neutral-bluish-1000",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-1000 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(15, 17, 21)",
				"dark": "rgb(15, 17, 21)"
			},
			{
				"name": "--dsw-static-neutral-bluish-150",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-150 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(233, 236, 242)",
				"dark": "rgb(233, 236, 242)"
			},
			{
				"name": "--dsw-static-neutral-bluish-200",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-200 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(225, 229, 238)",
				"dark": "rgb(225, 229, 238)"
			},
			{
				"name": "--dsw-static-neutral-bluish-300",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-300 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(207, 211, 214)",
				"dark": "rgb(207, 211, 214)"
			},
			{
				"name": "--dsw-static-neutral-bluish-400",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-400 阶",
				"usedBy": ["主题外观", "对话区"],
				"light": "rgb(173, 178, 184)",
				"dark": "rgb(173, 178, 184)"
			},
			{
				"name": "--dsw-static-neutral-bluish-50",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-50 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(249, 250, 251)",
				"dark": "rgb(249, 250, 251)"
			},
			{
				"name": "--dsw-static-neutral-bluish-500",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-500 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(151, 157, 166)",
				"dark": "rgb(151, 157, 166)"
			},
			{
				"name": "--dsw-static-neutral-bluish-60",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-60 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(245, 246, 247)",
				"dark": "rgb(249, 250, 251)"
			},
			{
				"name": "--dsw-static-neutral-bluish-600",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-600 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(129, 133, 140)",
				"dark": "rgb(129, 133, 140)"
			},
			{
				"name": "--dsw-static-neutral-bluish-700",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-700 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(97, 102, 107)",
				"dark": "rgb(97, 102, 107)"
			},
			{
				"name": "--dsw-static-neutral-bluish-75",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-75 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(241, 243, 245)",
				"dark": "rgb(241, 243, 245)"
			},
			{
				"name": "--dsw-static-neutral-bluish-750",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-750 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(67, 69, 74)",
				"dark": "rgb(67, 69, 74)"
			},
			{
				"name": "--dsw-static-neutral-bluish-800",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-800 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(53, 54, 56)",
				"dark": "rgb(53, 54, 56)"
			},
			{
				"name": "--dsw-static-neutral-bluish-850",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-850 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(44, 44, 46)",
				"dark": "rgb(44, 44, 46)"
			},
			{
				"name": "--dsw-static-neutral-bluish-875",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-875 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(35, 35, 36)",
				"dark": "rgb(35, 35, 36)"
			},
			{
				"name": "--dsw-static-neutral-bluish-900",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-900 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(27, 27, 28)",
				"dark": "rgb(27, 27, 28)"
			},
			{
				"name": "--dsw-static-neutral-bluish-950",
				"group": "static",
				"description": "Static palette color.",
				"zh": "暖灰（中性色系） bluish-950 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(21, 21, 23)",
				"dark": "rgb(21, 21, 23)"
			},
			{
				"name": "--dsw-static-red-100",
				"group": "static",
				"description": "Static palette color.",
				"zh": "红（错误色系） 100 阶",
				"usedBy": [],
				"light": "rgb(254, 226, 226)",
				"dark": "rgb(254, 226, 226)"
			},
			{
				"name": "--dsw-static-red-400",
				"group": "static",
				"description": "Static palette color.",
				"zh": "红（错误色系） 400 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(242, 90, 90)",
				"dark": "rgb(242, 90, 90)"
			},
			{
				"name": "--dsw-static-red-50",
				"group": "static",
				"description": "Static palette color.",
				"zh": "红（错误色系） 50 阶",
				"usedBy": [],
				"light": "rgb(254, 242, 242)",
				"dark": "rgb(254, 242, 242)"
			},
			{
				"name": "--dsw-static-red-500",
				"group": "static",
				"description": "Static palette color.",
				"zh": "红（错误色系） 500 阶",
				"usedBy": [],
				"light": "rgb(239, 68, 68)",
				"dark": "rgb(239, 68, 68)"
			},
			{
				"name": "--dsw-static-red-600",
				"group": "static",
				"description": "Static palette color.",
				"zh": "红（错误色系） 600 阶",
				"usedBy": ["主题外观"],
				"light": "rgb(236, 19, 19)",
				"dark": "rgb(236, 19, 19)"
			},
			{
				"name": "--dsw-static-red-900",
				"group": "static",
				"description": "Static palette color.",
				"zh": "红（错误色系） 900 阶",
				"usedBy": [],
				"light": "rgb(87, 12, 12)",
				"dark": "rgb(87, 12, 12)"
			}
		];
		//#endregion
		//#region src/client/studio-controller.ts
		/** The Host profile entry id owning the durable config (mirrors src/index.ts). */
		const SKIN_LAB_ENTRY_ID = "ui-skin-lab";
		/** Override-layer sources: saved sits under trial, later layers win per token. */
		const TRIAL_SOURCE = "skin-lab-trial";
		const SAVED_SOURCE = "skin-lab-saved";
		/**
		* Build the controller for one plugin activation.
		* @param ctx - the client cordis context (theme + settingsScope seats).
		*/
		function createStudio(ctx) {
			const theme = ctx.get("theme");
			if (theme === void 0) throw new Error("skin-lab: theme service is not running");
			const catalog = new Map(TOKEN_CATALOG.map((token) => [token.name, { ...token }]));
			for (const inspected of theme.exportInspectTokens()) {
				if (catalog.has(inspected.name)) continue;
				catalog.set(inspected.name, {
					name: inspected.name,
					group: "other",
					description: inspected.description || "Theme token registered by the current Client composition.",
					zh: "动态注册 token（当前组合贡献）",
					usedBy: [],
					light: "",
					dark: "",
					dynamic: true
				});
			}
			const tokens = [...catalog.values()].sort((left, right) => left.name.localeCompare(right.name));
			let trial = {};
			let trialDisposer;
			let savedDisposer;
			let saved = {};
			let background = "";
			let backdropLocked = false;
			let frozen = [];
			const frozenDisposers = /* @__PURE__ */ new Map();
			const trialListeners = /* @__PURE__ */ new Set();
			const durableListeners = /* @__PURE__ */ new Set();
			const notify = (listeners) => {
				for (const listener of listeners) listener();
			};
			const applyTrialLayer = () => {
				trialDisposer?.();
				trialDisposer = void 0;
				if (Object.keys(trial).length > 0) trialDisposer = theme.overrideTokens(TRIAL_SOURCE, trial);
			};
			ctx.effect(() => () => {
				trialDisposer?.();
			}, "skin-lab: trial layer");
			const applySavedLayer = (map) => {
				savedDisposer?.();
				savedDisposer = void 0;
				if (Object.keys(map).length > 0) savedDisposer = theme.overrideTokens(SAVED_SOURCE, map);
			};
			/** Register one frozen theme; duplicate ids dispose the previous occupant. */
			const registerFrozen = (entry) => {
				frozenDisposers.get(entry.id)?.();
				frozenDisposers.set(entry.id, theme.register({
					id: entry.id,
					colorScheme: entry.colorScheme,
					tokens: { ...entry.tokens }
				}));
			};
			/** Paint the backdrop on the body (cover, centered); '' restores none. */
			const paintBackdrop = (image) => {
				const style = document.body.style;
				if (image === "") {
					style.removeProperty("background-image");
					style.removeProperty("background-size");
					style.removeProperty("background-position");
					style.removeProperty("background-repeat");
					style.removeProperty("background-attachment");
					return;
				}
				style.backgroundImage = `url("${image}")`;
				style.backgroundSize = "cover";
				style.backgroundPosition = "center";
				style.backgroundRepeat = "no-repeat";
				style.backgroundAttachment = "fixed";
			};
			const scope = ctx.configForms.get(SKIN_LAB_ENTRY_ID);
			const adopt = () => {
				const value = scope.getSnapshot().value;
				saved = value?.overrides ?? {};
				applySavedLayer(saved);
				for (const entry of frozen) frozenDisposers.get(entry.id)?.();
				frozenDisposers.clear();
				frozen = value?.themes ?? [];
				for (const entry of frozen) registerFrozen(entry);
				background = value?.background ?? "";
				value?.customBackdrop;
				backdropLocked = value?.backdropLocked ?? false;
				paintBackdrop(background);
				notify(durableListeners);
			};
			scope.subscribe(adopt);
			adopt();
			return {
				tokens,
				getCurrent(name) {
					return getComputedStyle(document.body).getPropertyValue(name).trim();
				},
				getTrial() {
					return trial;
				},
				setTrial(map) {
					trial = map;
					applyTrialLayer();
					notify(trialListeners);
				},
				resetTrial() {
					trial = {};
					trialDisposer?.();
					trialDisposer = void 0;
					notify(trialListeners);
				},
				subscribeTrial(listener) {
					trialListeners.add(listener);
					return () => {
						trialListeners.delete(listener);
					};
				},
				getSaved() {
					return saved;
				},
				async save(map) {
					saved = map;
					applySavedLayer(saved);
					notify(durableListeners);
					await scope.set("overrides", map);
				},
				async clearSaved() {
					saved = {};
					savedDisposer?.();
					savedDisposer = void 0;
					notify(durableListeners);
					await scope.set("overrides", {});
				},
				async applyBackground(image) {
					background = image;
					paintBackdrop(background);
					notify(durableListeners);
					await scope.set("background", image);
				},
				getBackground() {
					return background;
				},
				getBackdropLocked() {
					return backdropLocked;
				},
				async setBackdropLocked(locked) {
					backdropLocked = locked;
					notify(durableListeners);
					await scope.set("backdropLocked", locked);
				},
				async setCustomBackdrop(image) {
					background = image;
					backdropLocked = true;
					paintBackdrop(background);
					notify(durableListeners);
					await scope.set("customBackdrop", image);
					await scope.set("background", image);
					await scope.set("backdropLocked", true);
				},
				getThemes() {
					return frozen;
				},
				async freezeTheme(colorScheme, tokenMap) {
					const id = `skin-lab-${Date.now().toString(36)}`;
					const entry = {
						id,
						colorScheme,
						tokens: { ...tokenMap }
					};
					registerFrozen(entry);
					frozen = [...frozen, entry];
					notify(durableListeners);
					await scope.set("themes", frozen);
					return id;
				},
				async removeTheme(id) {
					frozenDisposers.get(id)?.();
					frozenDisposers.delete(id);
					frozen = frozen.filter((entry) => entry.id !== id);
					notify(durableListeners);
					await scope.set("themes", frozen);
				},
				applyTheme(id) {
					theme.setTheme(id);
				},
				resetTheme() {
					theme.setTheme("system");
				},
				subscribe(listener) {
					return ctx.on("theme/change", listener);
				},
				subscribeSaved(listener) {
					durableListeners.add(listener);
					return () => {
						durableListeners.delete(listener);
					};
				},
				snapshot() {
					return theme.getTheme();
				}
			};
		}
		//#endregion
		//#region src/client/studio.css.ts
		/** Skin Studio panel styles, injected once at plugin activation. */
		const STUDIO_CSS = `
[data-skin-studio] {
  --ss-gap: 12px;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

[data-skin-studio] * { box-sizing: border-box; }

[data-skin-studio] .ss-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: var(--ss-gap);
}

[data-skin-studio] .ss-search {
  flex: 1 1 200px;
  min-width: 160px;
  height: 32px;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 16px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  outline: none;
  font-size: 13px;
}
[data-skin-studio] .ss-search:focus { border-color: var(--dsw-alias-brand-primary); }
[data-skin-studio] .ss-search::placeholder { color: var(--dsw-alias-label-caption); }

[data-skin-studio] .ss-tabs { display: flex; gap: 4px; }
[data-skin-studio] .ss-tab {
  height: 28px;
  padding: 0 12px;
  border: none;
  border-radius: 14px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
}
[data-skin-studio] .ss-tab:hover { background: var(--dsw-alias-interactive-bg-hover); }
[data-skin-studio] .ss-tabActive {
  background: var(--dsw-alias-interactive-bg-active);
  color: var(--dsw-alias-label-primary);
}

[data-skin-studio] .ss-btn {
  height: 28px;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}
[data-skin-studio] .ss-btn:hover { background: var(--dsw-alias-interactive-bg-hover); }
[data-skin-studio] .ss-btn:disabled { opacity: 0.45; cursor: default; }
[data-skin-studio] .ss-btnPrimary {
  border-color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary-inverted);
}
[data-skin-studio] .ss-btnPrimary:hover { opacity: 0.9; background: var(--dsw-alias-brand-primary); }

[data-skin-studio] .ss-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
[data-skin-studio] .ss-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  background: var(--dsw-alias-button-info-fill);
  color: var(--dsw-alias-label-primary-foreground);
  font-size: 11px;
  font-weight: 600;
}
[data-skin-studio] .ss-badgeSaved {
  background: var(--dsw-alias-state-success-primary);
  color: var(--dsw-alias-label-primary-inverted);
}

[data-skin-studio] .ss-note { color: var(--dsw-alias-label-secondary); font-size: 12px; }
[data-skin-studio] .ss-noteOk { color: var(--dsw-alias-state-success-primary); font-size: 12px; }

[data-skin-studio] .ss-list {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-1);
}

[data-skin-studio] .ss-row { border-top: 1px solid var(--dsw-alias-border-l1); }
[data-skin-studio] .ss-row:first-child { border-top: none; }

[data-skin-studio] .ss-rowMain {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 7px 12px;
  cursor: pointer;
  user-select: none;
}
[data-skin-studio] .ss-rowMain:hover { background: var(--dsw-alias-interactive-bg-hover); }

[data-skin-studio] .ss-swatch {
  width: 18px;
  height: 18px;
  border-radius: 5px;
  border: 1px solid var(--dsw-alias-border-l3);
  flex: none;
}
[data-skin-studio] .ss-swatchMuted {
  background-image: linear-gradient(45deg, var(--dsw-alias-border-l3) 25%, transparent 25%, transparent 75%, var(--dsw-alias-border-l3) 75%),
    linear-gradient(45deg, var(--dsw-alias-border-l3) 25%, transparent 25%, transparent 75%, var(--dsw-alias-border-l3) 75%);
  background-size: 8px 8px;
  background-position: 0 0, 4px 4px;
}

[data-skin-studio] .ss-tokenMeta { min-width: 0; }
[data-skin-studio] .ss-tokenName {
  font-family: 'SF Mono', 'JetBrains Mono', Consolas, monospace;
  font-size: 12px;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[data-skin-studio] .ss-tokenDesc {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[data-skin-studio] .ss-modules { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 3px; }
[data-skin-studio] .ss-moduleChip {
  display: inline-flex;
  align-items: center;
  height: 16px;
  padding: 0 6px;
  border-radius: 8px;
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-secondary);
  font-size: 10px;
  line-height: 1;
  white-space: nowrap;
}
[data-skin-studio] .ss-rowValue {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
[data-skin-studio] .ss-pair { display: flex; align-items: center; gap: 4px; flex: none; }
[data-skin-studio] .ss-pairDot {
  width: 12px;
  height: 12px;
  border-radius: 4px;
  border: 1px solid var(--dsw-alias-border-l3);
  flex: none;
}
[data-skin-studio] .ss-pairLabel {
  font-size: 10px;
  color: var(--dsw-alias-label-tertiary);
  text-transform: uppercase;
}
[data-skin-studio] .ss-trialMark {
  flex: none;
  padding: 0 6px;
  border-radius: 8px;
  background: var(--dsw-alias-state-warn-tertiary);
  color: var(--dsw-alias-state-warn-label);
  font-size: 10px;
  font-weight: 600;
}

[data-skin-studio] .ss-editor {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px;
  padding: 10px 12px 12px 46px;
  background: var(--dsw-alias-bg-layer-2);
}
[data-skin-studio] .ss-field { display: flex; flex-direction: column; gap: 4px; }
[data-skin-studio] .ss-fieldLabel {
  font-size: 10px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.4px;
}
[data-skin-studio] .ss-fieldRow { display: flex; align-items: center; gap: 6px; }
[data-skin-studio] .ss-colorInput {
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-1);
  cursor: pointer;
  flex: none;
}
[data-skin-studio] .ss-textInput {
  width: 190px;
  height: 30px;
  padding: 0 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  outline: none;
  font-family: 'SF Mono', 'JetBrains Mono', Consolas, monospace;
  font-size: 11px;
}
[data-skin-studio] .ss-textInput:focus { border-color: var(--dsw-alias-brand-primary); }
[data-skin-studio] .ss-editorActions { display: flex; align-items: center; gap: 8px; margin-left: auto; }

[data-skin-studio] .ss-preview { display: flex; flex-direction: column; gap: 4px; }
[data-skin-studio] .ss-previewCard {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 92px;
  height: 44px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  font-size: 12px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
}

[data-skin-studio] .ss-paletteRow {
  flex-basis: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 2px;
}
[data-skin-studio] .ss-palette { display: flex; flex-wrap: wrap; gap: 5px; }
[data-skin-studio] .ss-paletteDot {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l3);
  cursor: pointer;
  padding: 0;
  flex: none;
}
[data-skin-studio] .ss-paletteDot:hover { transform: scale(1.15); }

[data-skin-studio] .ss-empty { padding: 24px; text-align: center; color: var(--dsw-alias-label-tertiary); }
[data-skin-studio] .ss-frozenList {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: var(--ss-gap);
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
}
[data-skin-studio] .ss-frozenRow {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}
[data-skin-studio] .ss-frozenId {
  font-family: 'SF Mono', 'JetBrains Mono', Consolas, monospace;
  font-size: 11px;
  color: var(--dsw-alias-label-primary);
  flex: 1 1 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[data-skin-studio] .ss-hint {
  margin-top: var(--ss-gap);
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}

[data-skin-studio] .ss-presets {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: var(--ss-gap);
  padding: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
}
[data-skin-studio] .ss-presetRow {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
[data-skin-studio] .ss-presetCard {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  text-align: left;
  font-size: 12px;
  overflow: hidden;
}
[data-skin-studio] .ss-presetCard:hover { border-color: var(--dsw-alias-brand-primary); }
[data-skin-studio] .ss-presetApplied {
  border: 2px solid var(--dsw-alias-state-success-primary) !important;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.22);
}
[data-skin-studio] .ss-presetBadge {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
  color: var(--dsw-alias-label-primary-inverted);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
}
[data-skin-studio] .ss-presetBackdrop {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 58px;
  background-size: cover;
  background-position: center;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
[data-skin-studio] .ss-uploadHint {
  font-size: 22px;
  color: var(--dsw-alias-label-tertiary);
  line-height: 1;
}
[data-skin-studio] .ss-lockRow {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  user-select: none;
}
[data-skin-studio] .ss-lockCheck { accent-color: var(--dsw-alias-brand-primary); }
[data-skin-studio] .ss-presetBody { display: flex; flex-direction: column; gap: 6px; padding: 10px 12px 12px; }
[data-skin-studio] .ss-presetSwatches { display: flex; gap: 5px; }
[data-skin-studio] .ss-presetSwatches span {
  width: 22px;
  height: 22px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-border-l3);
  flex: none;
}
[data-skin-studio] .ss-presetName {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  font-size: 13px;
}
[data-skin-studio] .ss-presetCheck { color: var(--dsw-alias-state-success-primary); font-size: 11px; font-weight: 500; }
[data-skin-studio] .ss-presetDesc {
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
}
[data-skin-studio] .ss-presetOfficial { border-style: dashed; }
`;
		//#endregion
		//#region src/client/index.ts
		/**
		* Browser half of the Skin Studio: registers the Skin Studio as a first-level
		* settings section and injects the panel stylesheet. All runtime capability
		* comes through cordis services (slots + theme); platform packages stay
		* type-only imports so the bundle resolves through the loader module table.
		*/
		/** Services required before the lab can mount its section and saved layer.
		* `configForms` is the durable-state transport: DSH 0.1.7 replaced the removed
		* `settingsScope` binder with one config form per Host entry, and `connection`
		* + `remote` are what that form reads and writes through. Without them the
		* saved layer would silently never replay (the restart-loses-everything bug). */
		const inject = [
			"slots",
			"theme",
			"configForms",
			"connection",
			"remote"
		];
		const STYLE_TAG_ID = "dsh-skin-lab/studio.css";
		/** Inject the panel stylesheet once (idempotent under re-evaluation). */
		function insertStyles() {
			if (typeof document === "undefined") return;
			if (document.querySelector(`style[data-plugin-css="${STYLE_TAG_ID}"]`) !== null) return;
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-skin-lab";
			tag.dataset.pluginCss = STYLE_TAG_ID;
			tag.textContent = STUDIO_CSS;
			document.head.append(tag);
		}
		/**
		* Register the Skin Lab as a first-level settings section. The lab is one
		* plugin activation; its controller closes over the theme + settings services.
		* The saved skin replays on boot (settings scope adoption) and the panel
		* unmount (section switch / settings close) restores only the try-on layer —
		* the saved layer stays.
		* @param ctx - client root context.
		*/
		function apply(ctx) {
			insertStyles();
			const studio = createStudio(ctx);
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "skin-lab",
				order: 130,
				label: () => "皮肤实验室"
			}, () => (0, react.createElement)(SkinStudioPanel, { studio })));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map