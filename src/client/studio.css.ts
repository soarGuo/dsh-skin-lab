/** Skin Studio panel styles, injected once at plugin activation. */
export const STUDIO_CSS = `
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
`
