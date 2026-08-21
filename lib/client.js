window.__ModuleLoader__.load({
	id: "dsh-skin-studio",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/skin-studio.tsx
		/**
		* Skin Studio panel: the settings-section surface for skin authors.
		* Token browser (grouped, searchable) + per-token light/dark editor with live
		* try-on + JSON export and freeze-as-theme. Pure browser work over the
		* official theme service — no host round-trips.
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
		/** Whether a CSS value can paint a solid color swatch. */
		function isColorValue(value) {
			if (value === "") return false;
			if (HEX_RE.test(value)) return true;
			return /^(rgb|rgba|hsl|hsla|oklch|oklab|color)\(/.test(value);
		}
		/** Trim to the color-input contract (#rrggbb); empty when not a hex color. */
		function toColorInput(value) {
			if (typeof value !== "string") return "#000000";
			const v = value.trim();
			return /^#[0-9a-fA-F]{6}$/.test(v) ? v : "#000000";
		}
		function SkinStudioPanel(props) {
			const { studio } = props;
			const [query, setQuery] = (0, react.useState)("");
			const [tab, setTab] = (0, react.useState)("alias");
			const [trial, setTrial] = (0, react.useState)({});
			const [expanded, setExpanded] = (0, react.useState)(null);
			const [version, setVersion] = (0, react.useState)(0);
			const [note, setNote] = (0, react.useState)("");
			(0, react.useEffect)(() => {
				const off = studio.subscribe(() => {
					setVersion((v) => v + 1);
				});
				return () => {
					off();
					studio.applyOverrides(null);
				};
			}, [studio]);
			(0, react.useEffect)(() => {
				studio.applyOverrides(trial);
			}, [studio, trial]);
			const filtered = (0, react.useMemo)(() => {
				const needle = query.trim().toLowerCase();
				return studio.tokens.filter((token) => {
					if (tab === "dynamic" ? !token.dynamic : token.dynamic || token.group !== tab) return false;
					if (needle === "") return true;
					return token.name.toLowerCase().includes(needle) || token.description.toLowerCase().includes(needle);
				});
			}, [
				studio.tokens,
				query,
				tab,
				version
			]);
			const trialCount = Object.keys(trial).length;
			const edit = (name, scheme, value, base) => {
				setTrial((prev) => ({
					...prev,
					[name]: {
						...base,
						[scheme]: value
					}
				}));
			};
			const resetToken = (name) => {
				setTrial((prev) => {
					const next = { ...prev };
					delete next[name];
					return next;
				});
			};
			const resetAll = () => {
				setTrial({});
			};
			const flash = (text) => {
				setNote(text);
				window.setTimeout(() => {
					setNote("");
				}, 3e3);
			};
			const exportObject = () => ({
				name: "skin-studio-trial",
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
				link.download = "skin-studio-trial.json";
				link.click();
				URL.revokeObjectURL(url);
				flash("已下载 skin-studio-trial.json");
			};
			const freeze = () => {
				if (trialCount === 0) {
					flash("先试穿至少一个 token 再固化");
					return;
				}
				const scheme = studio.snapshot().active.colorScheme;
				const tokens = {};
				for (const [name, modes] of Object.entries(trial)) tokens[name] = modes[scheme];
				const id = studio.freezeTheme(scheme, tokens);
				flash(`已固化为主题「${id}」，可在设置 → 通用 → 外观里切换`);
			};
			const renderEditor = (token) => {
				const modes = {
					light: trial[token.name]?.light ?? (token.light !== "" ? token.light : studio.getCurrent(token.name)),
					dark: trial[token.name]?.dark ?? (token.dark !== "" ? token.dark : studio.getCurrent(token.name))
				};
				const field = (scheme) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ss-field",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "ss-fieldLabel",
						children: scheme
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
							className: "ss-editorActions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ss-note",
								children: "修改立即生效，关闭面板即还原"
							}), trial[token.name] !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ss-btn",
								onClick: () => {
									resetToken(token.name);
								},
								children: "还原此 token"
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
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ss-tokenName",
									children: token.name
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ss-tokenDesc",
									children: token.description || (token.dynamic ? "动态注册 token" : current)
								})]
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
								placeholder: "搜索 token 名称或描述…",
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
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ss-btn",
								disabled: trialCount === 0,
								onClick: resetAll,
								children: "全部还原"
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
								className: "ss-btn ss-btnPrimary",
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
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ss-hint",
						children: "提示：点击 token 行展开 light/dark 编辑器，修改即时试穿（仅本页生效，关闭面板自动还原）。 「复制 JSON」得到 override 格式，「固化为主题」把当前明暗值注册成可选主题——固化结果重启后仍在， 不想要时刷新页面即可（固化主题随插件会话生命周期存在）。"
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
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-950)"
			},
			{
				"name": "--dsw-alias-bg-layer-1",
				"group": "alias",
				"description": "Primary raised surface background.",
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-875)"
			},
			{
				"name": "--dsw-alias-bg-layer-2",
				"group": "alias",
				"description": "Secondary nested surface background.",
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-bg-layer-3",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-bg-mask-1",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(0, 0, 0, 0.24)",
				"dark": "rgba(0, 0, 0, 0.5)"
			},
			{
				"name": "--dsw-alias-bg-mask-2",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(0, 0, 0, 0.12)",
				"dark": "rgba(0, 0, 0, 0.2)"
			},
			{
				"name": "--dsw-alias-bg-mask-3",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(0, 0, 0, 0.48)",
				"dark": "rgba(0, 0, 0, 0.48)"
			},
			{
				"name": "--dsw-alias-bg-mask-drop",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(255, 255, 255, 0.7)",
				"dark": "rgba(39, 39, 48, 0.7)"
			},
			{
				"name": "--dsw-alias-bg-mask-photo",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(0, 0, 0, 0.88)",
				"dark": "rgba(0, 0, 0, 0.88)"
			},
			{
				"name": "--dsw-alias-bg-module-platform",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-60)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-bg-multi-select",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-60)",
				"dark": "var(--dsw-static-neutral-850)"
			},
			{
				"name": "--dsw-alias-bg-overlay",
				"group": "alias",
				"description": "Overlay and popover background.",
				"light": "var(--dsw-static-neutral-bluish-150)",
				"dark": "var(--dsw-static-neutral-bluish-700)"
			},
			{
				"name": "--dsw-alias-bg-skeleton",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(0, 0, 0, 0.04)",
				"dark": "rgba(255, 255, 255, 0.08)"
			},
			{
				"name": "--dsw-alias-border-inverted",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(0, 0, 0, 0)",
				"dark": "rgba(255, 255, 255, 0.06)"
			},
			{
				"name": "--dsw-alias-border-inverted2",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(0, 0, 0, 0)",
				"dark": "rgba(255, 255, 255, 0.08)"
			},
			{
				"name": "--dsw-alias-border-l1",
				"group": "alias",
				"description": "Primary subtle border.",
				"light": "rgba(0, 0, 0, 0.04)",
				"dark": "rgba(255, 255, 255, 0.06)"
			},
			{
				"name": "--dsw-alias-border-l2",
				"group": "alias",
				"description": "Secondary stronger border.",
				"light": "rgba(0, 0, 0, 0.1)",
				"dark": "rgba(255, 255, 255, 0.12)"
			},
			{
				"name": "--dsw-alias-border-l2-darkmode-thin",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(0, 0, 0, 0.1)",
				"dark": "rgba(255, 255, 255, 0.06)"
			},
			{
				"name": "--dsw-alias-border-l3",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(0, 0, 0, 0.12)",
				"dark": "rgba(255, 255, 255, 0.16)"
			},
			{
				"name": "--dsw-alias-border-l4",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(0, 0, 0, 0.16)",
				"dark": "rgba(255, 255, 255, 0.2)"
			},
			{
				"name": "--dsw-alias-brand-primary",
				"group": "alias",
				"description": "Primary brand accent.",
				"light": "var(--dsw-static-neutral-bluish-1000)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-brand-primary-invert",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-1000)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-brand-primary-new-colorprimary-new-color",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgb(65, 118, 230)",
				"dark": "var(--dsw-static-deepseek-450)"
			},
			{
				"name": "--dsw-alias-brand-text",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-1000)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-button-contrast-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-700)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-button-elevated-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-alias-button-floating-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-button-floating-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-75)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-button-ghost-active-border",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-500)",
				"dark": "var(--dsw-static-neutral-bluish-600)"
			},
			{
				"name": "--dsw-alias-button-ghost-active-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-100)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-alias-button-ghost-active-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-150)",
				"dark": "var(--dsw-static-neutral-bluish-700)"
			},
			{
				"name": "--dsw-alias-button-info-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-deepseek-500)",
				"dark": "var(--dsw-static-deepseek-400)"
			},
			{
				"name": "--dsw-alias-button-info-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-deepseek-400)",
				"dark": "var(--dsw-static-deepseek-500)"
			},
			{
				"name": "--dsw-alias-button-primary-dimmed",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-100)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-alias-button-primary-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-alias-brand-primary)",
				"dark": "var(--dsw-alias-brand-primary)"
			},
			{
				"name": "--dsw-alias-button-primary-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-750)",
				"dark": "var(--dsw-static-neutral-bluish-100)"
			},
			{
				"name": "--dsw-alias-button-tool-bar-fill",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(84, 85, 87, 0.5)",
				"dark": "rgba(84, 85, 87, 0.5)"
			},
			{
				"name": "--dsw-alias-button-tool-bar-fill-invisible",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(31, 31, 31, 0.36)",
				"dark": "rgba(31, 31, 31, 0.36)"
			},
			{
				"name": "--dsw-alias-button-tool-bar-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(84, 85, 87, 0.6)",
				"dark": "rgba(84, 85, 87, 0.6)"
			},
			{
				"name": "--dsw-alias-interactive-bg-active",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(38, 49, 72, 0.1)",
				"dark": "rgba(255, 255, 255, 0.14)"
			},
			{
				"name": "--dsw-alias-interactive-bg-hover",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(38, 49, 72, 0.06)",
				"dark": "rgba(255, 255, 255, 0.08)"
			},
			{
				"name": "--dsw-alias-interactive-bg-hover-accent",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(38, 49, 72, 0.14)",
				"dark": "rgba(255, 255, 255, 0.24)"
			},
			{
				"name": "--dsw-alias-interactive-bg-hover-danger",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "rgba(236, 19, 19, 0.05)",
				"dark": "rgba(242, 90, 90, 0.15)"
			},
			{
				"name": "--dsw-alias-interactive-bg-hover-solid",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-75)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-label-caption",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-400)",
				"dark": "var(--dsw-static-neutral-bluish-600)"
			},
			{
				"name": "--dsw-alias-label-dimmed",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-200)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-alias-label-primary",
				"group": "alias",
				"description": "Primary text color.",
				"light": "var(--dsw-static-neutral-bluish-1000)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-label-primary-bluish",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-blue-900)",
				"dark": "var(--dsw-static-neutral-bluish-50)"
			},
			{
				"name": "--dsw-alias-label-primary-dimmed",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-950)",
				"dark": "var(--dsw-static-neutral-bluish-100)"
			},
			{
				"name": "--dsw-alias-label-primary-foreground",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-1000)"
			},
			{
				"name": "--dsw-alias-label-primary-inverted",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-label-secondary",
				"group": "alias",
				"description": "Secondary text color.",
				"light": "var(--dsw-static-neutral-bluish-700)",
				"dark": "var(--dsw-static-neutral-bluish-300)"
			},
			{
				"name": "--dsw-alias-label-tertiary",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-600)",
				"dark": "var(--dsw-static-neutral-bluish-400)"
			},
			{
				"name": "--dsw-alias-markdown-citation",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-100)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-markdown-code-block",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-50)",
				"dark": "var(--dsw-static-neutral-bluish-900)"
			},
			{
				"name": "--dsw-alias-markdown-code-block-banner",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-50)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-markdown-code-segment-selected",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-alias-markdown-code-segment-unselected",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-75)",
				"dark": "var(--dsw-static-neutral-bluish-900)"
			},
			{
				"name": "--dsw-alias-markdown-inline-code",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-100)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-markdown-placeholder",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-60)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-markdown-tag",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-75)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-alias-scrollbar-bg-l1",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-200)",
				"dark": "var(--dsw-static-neutral-700)"
			},
			{
				"name": "--dsw-alias-scrollbar-bg-l2",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-200)",
				"dark": "var(--dsw-static-neutral-600)"
			},
			{
				"name": "--dsw-alias-scrollbar-hover-l1",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-300)",
				"dark": "var(--dsw-static-neutral-600)"
			},
			{
				"name": "--dsw-alias-scrollbar-hover-l2",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-300)",
				"dark": "var(--dsw-static-neutral-550)"
			},
			{
				"name": "--dsw-alias-state-business-primary",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-deepseek-500)",
				"dark": "var(--dsw-static-deepseek-400)"
			},
			{
				"name": "--dsw-alias-state-business-tertiary",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-deepseek-100)",
				"dark": "var(--dsw-static-deepseek-800)"
			},
			{
				"name": "--dsw-alias-state-error-primary",
				"group": "alias",
				"description": "Primary error state color.",
				"light": "var(--dsw-static-red-600)",
				"dark": "var(--dsw-static-red-400)"
			},
			{
				"name": "--dsw-alias-state-error-secondary",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-red-400)",
				"dark": "var(--dsw-static-red-400)"
			},
			{
				"name": "--dsw-alias-state-success-primary",
				"group": "alias",
				"description": "Primary success state color.",
				"light": "var(--dsw-static-green-500)",
				"dark": "var(--dsw-static-green-500)"
			},
			{
				"name": "--dsw-alias-state-success-secondary",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-green-400)",
				"dark": "var(--dsw-static-green-400)"
			},
			{
				"name": "--dsw-alias-state-success-tertiary",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-green-100)",
				"dark": "var(--dsw-static-green-900)"
			},
			{
				"name": "--dsw-alias-state-warn-label",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-amber-600)",
				"dark": "var(--dsw-static-amber-600)"
			},
			{
				"name": "--dsw-alias-state-warn-primary",
				"group": "alias",
				"description": "Primary warning state color.",
				"light": "var(--dsw-static-amber-500)",
				"dark": "var(--dsw-static-amber-500)"
			},
			{
				"name": "--dsw-alias-state-warn-secondary",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-amber-400)",
				"dark": "var(--dsw-static-amber-400)"
			},
			{
				"name": "--dsw-alias-state-warn-tertiary",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-amber-100)",
				"dark": "var(--dsw-static-amber-900)"
			},
			{
				"name": "--dsw-alias-toast-bg",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-800)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-alias-tooltip-bg",
				"group": "alias",
				"description": "Semantic alias token.",
				"light": "var(--dsw-static-neutral-bluish-850)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-linear-gradient-think",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"light": "linear-gradient(180deg, #fff 20.19%, rgba(255, 255, 255, 0) 100%)",
				"dark": "linear-gradient(180deg, #151517 20.19%, rgba(21, 21, 23, 0) 100%)"
			},
			{
				"name": "--dsw-linear-think-select",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"light": "linear-gradient(180deg, #f5f6f7 20.19%, rgba(245, 246, 247, 0) 100%)",
				"dark": "linear-gradient(180deg, #232325 20.19%, rgba(35, 35, 37, 0) 100%)"
			},
			{
				"name": "--dsw-mask-blur",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"light": "blur(2px)",
				"dark": "blur(2px)"
			},
			{
				"name": "--dsw-shadow-lv1",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"light": "0 2px 4px 0 rgba(0, 0, 0, 0.05)",
				"dark": "0 2px 4px 0 rgba(0, 0, 0, 0.05)"
			},
			{
				"name": "--dsw-shadow-lv1-blur",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"light": "0 4px 12px 0 rgba(0, 0, 0, 0.02)",
				"dark": "0 4px 12px 0 rgba(0, 0, 0, 0.02)"
			},
			{
				"name": "--dsw-shadow-lv2",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"light": "0 4px 12px 0 rgba(0, 0, 0, 0.02), 0 2px 8px 0 rgba(0, 0, 0, 0.04)",
				"dark": "0 4px 12px 0 rgba(0, 0, 0, 0.02), 0 2px 8px 0 rgba(0, 0, 0, 0.04)"
			},
			{
				"name": "--dsw-shadow-lv3",
				"group": "other",
				"description": "Typography, shadow or effect token.",
				"light": "0 0 1px 0 rgba(0, 0, 0, 0.2), 0 0 4px 0 rgba(0, 0, 0, 0.02), 0 12px 32px 0 rgba(0, 0, 0, 0.08);",
				"dark": "0 0 1px 0 rgba(0, 0, 0, 0.2), 0 0 4px 0 rgba(0, 0, 0, 0.02), 0 12px 32px 0 rgba(0, 0, 0, 0.08);"
			},
			{
				"name": "--dsw-specific-bubble",
				"group": "specific",
				"description": "Component-specific token.",
				"light": "var(--dsw-static-deepseek-50)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-specific-bubble-highlight",
				"group": "specific",
				"description": "Component-specific token.",
				"light": "var(--dsw-static-deepseek-200)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-specific-input-major",
				"group": "specific",
				"description": "Component-specific token.",
				"light": "var(--dsw-static-neutral-bluish-00)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-specific-login-input",
				"group": "specific",
				"description": "Component-specific token.",
				"light": "var(--dsw-static-neutral-bluish-50)",
				"dark": "var(--dsw-static-neutral-bluish-900)"
			},
			{
				"name": "--dsw-specific-menu",
				"group": "specific",
				"description": "Component-specific token.",
				"light": "var(--dsw-alias-bg-layer-3)",
				"dark": "var(--dsw-alias-bg-layer-3)"
			},
			{
				"name": "--dsw-specific-selector",
				"group": "specific",
				"description": "Component-specific token.",
				"light": "var(--dsw-static-neutral-bluish-60)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-specific-sidebar-fill",
				"group": "specific",
				"description": "Sidebar column and title-row background.",
				"light": "var(--dsw-static-neutral-bluish-50)",
				"dark": "var(--dsw-static-neutral-bluish-900)"
			},
			{
				"name": "--dsw-specific-sidebar-nav-item-active",
				"group": "specific",
				"description": "Component-specific token.",
				"light": "var(--dsw-static-neutral-bluish-100)",
				"dark": "var(--dsw-static-neutral-bluish-750)"
			},
			{
				"name": "--dsw-specific-sidebar-nav-item-active-accent",
				"group": "specific",
				"description": "Component-specific token.",
				"light": "var(--dsw-static-deepseek-100)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-specific-sidebar-nav-item-hover",
				"group": "specific",
				"description": "Component-specific token.",
				"light": "var(--dsw-static-neutral-bluish-75)",
				"dark": "var(--dsw-static-neutral-bluish-850)"
			},
			{
				"name": "--dsw-specific-tip",
				"group": "specific",
				"description": "Component-specific token.",
				"light": "var(--dsw-static-neutral-bluish-60)",
				"dark": "var(--dsw-static-neutral-bluish-800)"
			},
			{
				"name": "--dsw-static-amber-100",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(254, 245, 231)",
				"dark": "rgb(254, 245, 231)"
			},
			{
				"name": "--dsw-static-amber-400",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(247, 173, 49)",
				"dark": "rgb(247, 173, 49)"
			},
			{
				"name": "--dsw-static-amber-500",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(245, 158, 11)",
				"dark": "rgb(245, 158, 11)"
			},
			{
				"name": "--dsw-static-amber-600",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(221, 134, 41)",
				"dark": "rgb(221, 134, 41)"
			},
			{
				"name": "--dsw-static-amber-900",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(39, 36, 31)",
				"dark": "rgb(39, 36, 31)"
			},
			{
				"name": "--dsw-static-blue-100",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(219, 234, 254)",
				"dark": "rgb(219, 234, 254)"
			},
			{
				"name": "--dsw-static-blue-300",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(147, 197, 253)",
				"dark": "rgb(147, 197, 253)"
			},
			{
				"name": "--dsw-static-blue-400",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(96, 165, 250)",
				"dark": "rgb(96, 165, 250)"
			},
			{
				"name": "--dsw-static-blue-450",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(77, 147, 248)",
				"dark": "rgb(77, 147, 248)"
			},
			{
				"name": "--dsw-static-blue-50",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(239, 246, 255)",
				"dark": "rgb(239, 246, 255)"
			},
			{
				"name": "--dsw-static-blue-500",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(59, 130, 246)",
				"dark": "rgb(59, 130, 246)"
			},
			{
				"name": "--dsw-static-blue-50p",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(234, 243, 255)",
				"dark": "rgb(234, 243, 255)"
			},
			{
				"name": "--dsw-static-blue-600",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(37, 99, 235)",
				"dark": "rgb(37, 99, 235)"
			},
			{
				"name": "--dsw-static-blue-75",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(229, 240, 255)",
				"dark": "rgb(229, 240, 255)"
			},
			{
				"name": "--dsw-static-blue-800",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(30, 64, 175)",
				"dark": "rgb(30, 64, 175)"
			},
			{
				"name": "--dsw-static-blue-900",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(14, 48, 116)",
				"dark": "rgb(14, 48, 116)"
			},
			{
				"name": "--dsw-static-blue-950",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(23, 37, 84)",
				"dark": "rgb(23, 37, 84)"
			},
			{
				"name": "--dsw-static-deepseek-100",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(228, 237, 253)",
				"dark": "rgb(228, 237, 253)"
			},
			{
				"name": "--dsw-static-deepseek-200",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(211, 226, 255)",
				"dark": "rgb(211, 226, 255)"
			},
			{
				"name": "--dsw-static-deepseek-300",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(183, 200, 254)",
				"dark": "rgb(183, 200, 254)"
			},
			{
				"name": "--dsw-static-deepseek-400",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(103, 158, 254)",
				"dark": "rgb(103, 158, 254)"
			},
			{
				"name": "--dsw-static-deepseek-450",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(86, 134, 254)",
				"dark": "rgb(86, 134, 254)"
			},
			{
				"name": "--dsw-static-deepseek-50",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(237, 243, 254)",
				"dark": "rgb(237, 243, 254)"
			},
			{
				"name": "--dsw-static-deepseek-500",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(65, 118, 230)",
				"dark": "rgb(65, 118, 230)"
			},
			{
				"name": "--dsw-static-deepseek-600",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(72, 104, 178)",
				"dark": "rgb(72, 104, 178)"
			},
			{
				"name": "--dsw-static-deepseek-700-delete",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(47, 76, 143)",
				"dark": "rgb(47, 76, 143)"
			},
			{
				"name": "--dsw-static-deepseek-800",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(52, 65, 91)",
				"dark": "rgb(52, 65, 91)"
			},
			{
				"name": "--dsw-static-deepseek-900",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(40, 49, 66)",
				"dark": "rgb(40, 49, 66)"
			},
			{
				"name": "--dsw-static-green-100",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(230, 250, 237)",
				"dark": "rgb(230, 250, 237)"
			},
			{
				"name": "--dsw-static-green-400",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(78, 209, 126)",
				"dark": "rgb(78, 209, 126)"
			},
			{
				"name": "--dsw-static-green-500",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(34, 197, 94)",
				"dark": "rgb(34, 197, 94)"
			},
			{
				"name": "--dsw-static-green-900",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(35, 60, 44)",
				"dark": "rgb(35, 60, 44)"
			},
			{
				"name": "--dsw-static-neutral-00",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(255, 255, 255)",
				"dark": "rgb(255, 255, 255)"
			},
			{
				"name": "--dsw-static-neutral-100",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(245, 245, 245)",
				"dark": "rgb(245, 245, 245)"
			},
			{
				"name": "--dsw-static-neutral-1000",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(0, 0, 0)",
				"dark": "rgb(0, 0, 0)"
			},
			{
				"name": "--dsw-static-neutral-150",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(237, 237, 237)",
				"dark": "rgb(237, 237, 237)"
			},
			{
				"name": "--dsw-static-neutral-200",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(229, 229, 229)",
				"dark": "rgb(229, 229, 229)"
			},
			{
				"name": "--dsw-static-neutral-250",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(220, 220, 220)",
				"dark": "rgb(220, 220, 220)"
			},
			{
				"name": "--dsw-static-neutral-300",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(212, 212, 212)",
				"dark": "rgb(212, 212, 212)"
			},
			{
				"name": "--dsw-static-neutral-400",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(162, 164, 166)",
				"dark": "rgb(162, 164, 166)"
			},
			{
				"name": "--dsw-static-neutral-50",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(250, 250, 250)",
				"dark": "rgb(250, 250, 250)"
			},
			{
				"name": "--dsw-static-neutral-500",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(127, 130, 135)",
				"dark": "rgb(127, 130, 135)"
			},
			{
				"name": "--dsw-static-neutral-550",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(101, 103, 107)",
				"dark": "rgb(101, 103, 107)"
			},
			{
				"name": "--dsw-static-neutral-600",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(84, 85, 87)",
				"dark": "rgb(84, 85, 87)"
			},
			{
				"name": "--dsw-static-neutral-700",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(60, 60, 61)",
				"dark": "rgb(60, 60, 61)"
			},
			{
				"name": "--dsw-static-neutral-800",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(41, 41, 41)",
				"dark": "rgb(41, 41, 41)"
			},
			{
				"name": "--dsw-static-neutral-850",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(33, 33, 35)",
				"dark": "rgb(33, 33, 35)"
			},
			{
				"name": "--dsw-static-neutral-900",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(15, 15, 15)",
				"dark": "rgb(15, 15, 15)"
			},
			{
				"name": "--dsw-static-neutral-bluish-00",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(255, 255, 255)",
				"dark": "rgb(255, 255, 255)"
			},
			{
				"name": "--dsw-static-neutral-bluish-100",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(235, 238, 242)",
				"dark": "rgb(235, 238, 242)"
			},
			{
				"name": "--dsw-static-neutral-bluish-1000",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(15, 17, 21)",
				"dark": "rgb(15, 17, 21)"
			},
			{
				"name": "--dsw-static-neutral-bluish-150",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(233, 236, 242)",
				"dark": "rgb(233, 236, 242)"
			},
			{
				"name": "--dsw-static-neutral-bluish-200",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(225, 229, 238)",
				"dark": "rgb(225, 229, 238)"
			},
			{
				"name": "--dsw-static-neutral-bluish-300",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(207, 211, 214)",
				"dark": "rgb(207, 211, 214)"
			},
			{
				"name": "--dsw-static-neutral-bluish-400",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(173, 178, 184)",
				"dark": "rgb(173, 178, 184)"
			},
			{
				"name": "--dsw-static-neutral-bluish-50",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(249, 250, 251)",
				"dark": "rgb(249, 250, 251)"
			},
			{
				"name": "--dsw-static-neutral-bluish-500",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(151, 157, 166)",
				"dark": "rgb(151, 157, 166)"
			},
			{
				"name": "--dsw-static-neutral-bluish-60",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(245, 246, 247)",
				"dark": "rgb(249, 250, 251)"
			},
			{
				"name": "--dsw-static-neutral-bluish-600",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(129, 133, 140)",
				"dark": "rgb(129, 133, 140)"
			},
			{
				"name": "--dsw-static-neutral-bluish-700",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(97, 102, 107)",
				"dark": "rgb(97, 102, 107)"
			},
			{
				"name": "--dsw-static-neutral-bluish-75",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(241, 243, 245)",
				"dark": "rgb(241, 243, 245)"
			},
			{
				"name": "--dsw-static-neutral-bluish-750",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(67, 69, 74)",
				"dark": "rgb(67, 69, 74)"
			},
			{
				"name": "--dsw-static-neutral-bluish-800",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(53, 54, 56)",
				"dark": "rgb(53, 54, 56)"
			},
			{
				"name": "--dsw-static-neutral-bluish-850",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(44, 44, 46)",
				"dark": "rgb(44, 44, 46)"
			},
			{
				"name": "--dsw-static-neutral-bluish-875",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(35, 35, 36)",
				"dark": "rgb(35, 35, 36)"
			},
			{
				"name": "--dsw-static-neutral-bluish-900",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(27, 27, 28)",
				"dark": "rgb(27, 27, 28)"
			},
			{
				"name": "--dsw-static-neutral-bluish-950",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(21, 21, 23)",
				"dark": "rgb(21, 21, 23)"
			},
			{
				"name": "--dsw-static-red-100",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(254, 226, 226)",
				"dark": "rgb(254, 226, 226)"
			},
			{
				"name": "--dsw-static-red-400",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(242, 90, 90)",
				"dark": "rgb(242, 90, 90)"
			},
			{
				"name": "--dsw-static-red-50",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(254, 242, 242)",
				"dark": "rgb(254, 242, 242)"
			},
			{
				"name": "--dsw-static-red-500",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(239, 68, 68)",
				"dark": "rgb(239, 68, 68)"
			},
			{
				"name": "--dsw-static-red-600",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(236, 19, 19)",
				"dark": "rgb(236, 19, 19)"
			},
			{
				"name": "--dsw-static-red-900",
				"group": "static",
				"description": "Static palette color.",
				"light": "rgb(87, 12, 12)",
				"dark": "rgb(87, 12, 12)"
			}
		];
		//#endregion
		//#region src/client/studio-controller.ts
		/** Override-layer source for the try-on layer. */
		const TRIAL_SOURCE = "skin-studio-trial";
		/**
		* Build the controller for one plugin activation.
		* @param ctx - the client cordis context (theme service seat).
		*/
		function createStudio(ctx) {
			const theme = ctx.get("theme");
			if (theme === void 0) throw new Error("skin-studio: theme service is not running");
			const catalog = new Map(TOKEN_CATALOG.map((token) => [token.name, { ...token }]));
			for (const inspected of theme.exportInspectTokens()) {
				if (catalog.has(inspected.name)) continue;
				catalog.set(inspected.name, {
					name: inspected.name,
					group: "other",
					description: inspected.description || "Theme token registered by the current Client composition.",
					light: "",
					dark: "",
					dynamic: true
				});
			}
			const tokens = [...catalog.values()].sort((left, right) => left.name.localeCompare(right.name));
			let trialDisposer;
			let frozenDisposer;
			return {
				tokens,
				getCurrent(name) {
					return getComputedStyle(document.body).getPropertyValue(name).trim();
				},
				applyOverrides(map) {
					trialDisposer?.();
					trialDisposer = void 0;
					if (map !== null && Object.keys(map).length > 0) trialDisposer = theme.overrideTokens(TRIAL_SOURCE, map);
				},
				freezeTheme(colorScheme, tokenMap) {
					frozenDisposer?.();
					frozenDisposer = void 0;
					const id = `skin-studio-${Date.now().toString(36)}`;
					frozenDisposer = theme.register({
						id,
						colorScheme,
						tokens: { ...tokenMap }
					});
					return id;
				},
				subscribe(listener) {
					return ctx.on("theme/change", listener);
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

[data-skin-studio] .ss-empty { padding: 24px; text-align: center; color: var(--dsw-alias-label-tertiary); }
[data-skin-studio] .ss-hint {
  margin-top: var(--ss-gap);
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
`;
		//#endregion
		//#region src/client/index.ts
		/**
		* Browser half of the Skin Studio: registers the Skin Studio as a first-level
		* settings section and injects the panel stylesheet. All runtime capability
		* comes through cordis services (slots + theme); platform packages stay
		* type-only imports so the bundle resolves through the loader module table.
		*/
		/** Services required before the studio can mount its section. */
		const inject = ["slots", "theme"];
		const STYLE_TAG_ID = "dsh-skin-studio/studio.css";
		/** Inject the panel stylesheet once (idempotent under re-evaluation). */
		function insertStyles() {
			if (typeof document === "undefined") return;
			if (document.querySelector(`style[data-plugin-css="${STYLE_TAG_ID}"]`) !== null) return;
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-skin-studio";
			tag.dataset.pluginCss = STYLE_TAG_ID;
			tag.textContent = STUDIO_CSS;
			document.head.append(tag);
		}
		/**
		* Register the Skin Studio as a first-level settings section. The studio is
		* one plugin activation; its controller closes over the theme service and
		* the panel unmount (section switch / settings close) restores the try-on.
		* @param ctx - client root context.
		*/
		function apply(ctx) {
			insertStyles();
			const studio = createStudio(ctx);
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "skin-studio",
				order: 130,
				label: () => "皮肤工作台 Skin Studio"
			}, () => (0, react.createElement)(SkinStudioPanel, { studio })));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map