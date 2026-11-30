/**
 * Plugin styles: plain string, injected into <style data-plugin-css> at runtime.
 * Colors use host --dsw-* tokens; the brand accent is only used for emphasis.
 */

export const STYLE_ID = 'dsh-plugin-newhot/styles'

export const CSS = `
.nh-page {
  --nh-bg: var(--dsw-alias-bg-base, #ffffff);
  --nh-layer: var(--dsw-alias-bg-layer-2, #f7f8fa);
  --nh-hover: var(--dsw-alias-interactive-bg-hover, rgba(15, 23, 42, 0.04));
  --nh-text: var(--dsw-alias-label-primary, #131417);
  --nh-sub: var(--dsw-alias-label-secondary, #6b7280);
  --nh-border: var(--dsw-alias-border-l3, rgba(15, 23, 42, 0.09));
  --nh-accent: #3b5bff;
  --nh-accent-soft: rgba(59, 91, 255, 0.1);
  --nh-accent-line: rgba(59, 91, 255, 0.34);
  --nh-danger: var(--dsw-alias-state-error-primary, #b91c1c);
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--nh-bg);
  color: var(--nh-text);
  font: inherit;
  font-size: 14px;
  line-height: 1.45;
  padding-top: var(--dsh-frame-top-clearance, 0px);
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}

body[data-ds-dark-theme] .nh-page {
  --nh-accent: #7b8fff;
  --nh-accent-soft: rgba(123, 143, 255, 0.16);
  --nh-accent-line: rgba(123, 143, 255, 0.42);
}

.nh-page *,
.nh-page *::before,
.nh-page *::after {
  box-sizing: border-box;
}

/* ── header ─────────────────────────────────────────────── */

.nh-header {
  flex: none;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px clamp(16px, 3vw, 32px);
  border-bottom: 1px solid var(--nh-border);
  background: color-mix(in srgb, var(--nh-bg) 88%, transparent);
  backdrop-filter: blur(14px);
}

.nh-brand-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  color: inherit;
  text-decoration: none;
  border-radius: 7px;
}

.nh-brand {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.nh-brand__mark {
  display: inline-flex;
  align-items: center;
  color: var(--nh-accent);
}

.nh-brand__word {
  font-size: 15.5px;
  font-weight: 700;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.nh-brand__hot {
  color: var(--nh-accent);
}

.nh-brand-sub {
  padding-left: 10px;
  border-left: 1px solid var(--nh-border);
  font-size: 11.5px;
  color: var(--nh-sub);
  white-space: nowrap;
}

.nh-header__right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.nh-stats {
  font-size: 12px;
  color: var(--nh-sub);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.nh-cta {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 12px;
  border-radius: 8px;
  background: var(--nh-accent);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: filter 140ms ease, transform 140ms ease;
}

.nh-cta:hover {
  filter: brightness(1.06);
}

.nh-cta:active {
  transform: translateY(1px);
}

/* ── shell ──────────────────────────────────────────────── */

.nh-shell {
  flex: 1;
  min-height: 0;
  display: flex;
}

.nh-side {
  flex: none;
  width: 188px;
  padding: 14px 10px;
  border-right: 1px solid var(--nh-border);
  overflow-y: auto;
  scrollbar-width: thin;
}

.nh-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nh-nav__label {
  margin: 0 0 7px;
  padding: 0 10px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--nh-sub);
}

.nh-nav__item {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  min-height: 36px;
  padding: 7px 10px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: var(--nh-sub);
  font: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;
}

.nh-nav__item:hover {
  background: var(--nh-hover);
  color: var(--nh-text);
}

.nh-nav__item--active {
  background: var(--nh-accent-soft);
  color: var(--nh-accent);
  font-weight: 600;
}

.nh-nav__icon {
  flex: none;
  display: inline-flex;
  align-items: center;
}

.nh-nav__text {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nh-nav__count {
  flex: none;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  opacity: 0.8;
}

/* ── main content ───────────────────────────────────────── */

.nh-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.nh-content {
  flex: none;
  padding: 16px clamp(18px, 3vw, 32px) 12px;
  border-bottom: 1px solid var(--nh-border);
}

.nh-eyebrow {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--nh-sub);
}

.nh-title {
  margin: 6px 0 0;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.nh-desc {
  margin: 6px 0 0;
  max-width: 72ch;
  font-size: 13px;
  line-height: 1.6;
  color: var(--nh-sub);
}

.nh-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.nh-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 11px;
  border: 1px solid var(--nh-border);
  border-radius: 999px;
  background: transparent;
  color: var(--nh-sub);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;
}

.nh-tab:hover {
  background: var(--nh-hover);
}

.nh-tab--active {
  background: var(--nh-accent-soft);
  border-color: var(--nh-accent-line);
  color: var(--nh-accent);
  font-weight: 600;
}

.nh-tab__count {
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
  opacity: 0.75;
}

.nh-window {
  margin: 10px 0 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  letter-spacing: 0.04em;
  color: var(--nh-sub);
}

.nh-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 clamp(18px, 3vw, 32px) 28px;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l2, transparent) transparent;
}

/* ── article list ───────────────────────────────────────── */

.nh-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.nh-article {
  border-top: 1px solid var(--nh-border);
}

.nh-article:first-child {
  border-top: 0;
}

.nh-article__link {
  display: block;
  padding: 13px 0 14px;
  color: inherit;
  text-decoration: none;
  border-radius: 6px;
}

.nh-article__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 11.5px;
  color: var(--nh-sub);
}

.nh-chip {
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 7px;
  border-radius: 5px;
  background: var(--nh-layer);
  color: var(--nh-sub);
  font-size: 10.5px;
  line-height: 1;
  white-space: nowrap;
}

.nh-chip--accent {
  background: var(--nh-accent-soft);
  color: var(--nh-accent);
}

.nh-date {
  font-variant-numeric: tabular-nums;
}

.nh-article__arrow {
  margin-left: auto;
  opacity: 0;
  transition: opacity 140ms ease, transform 140ms ease;
}

.nh-article__link:hover .nh-article__arrow {
  opacity: 0.7;
  transform: translate(1px, -1px);
}

.nh-article__title {
  display: block;
  margin-top: 6px;
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1.45;
  letter-spacing: -0.01em;
  color: var(--nh-text);
  transition: color 140ms ease;
}

.nh-article__link:hover .nh-article__title {
  color: var(--nh-accent);
}

.nh-article__desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 5px;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--nh-sub);
}

.nh-more {
  display: flex;
  justify-content: center;
  padding: 18px 0 8px;
}

.nh-more__button {
  height: 32px;
  padding: 0 16px;
  border: 1px solid var(--nh-border);
  border-radius: 999px;
  background: transparent;
  color: var(--nh-sub);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;
}

.nh-more__button:hover {
  background: var(--nh-hover);
  color: var(--nh-text);
}

.nh-more__status {
  margin: 0;
  font-size: 11.5px;
  color: var(--nh-sub);
}

/* ── states ─────────────────────────────────────────────── */

.nh-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 180px;
  margin-top: 16px;
  padding: 32px 16px;
  border: 1px dashed var(--nh-border);
  border-radius: 12px;
  color: var(--nh-sub);
  font-size: 13px;
  text-align: center;
}

.nh-empty p {
  margin: 0;
}

.nh-empty__link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 12px;
  border: 1px solid var(--nh-accent-line);
  border-radius: 999px;
  color: var(--nh-accent);
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
}

.nh-empty__link:hover {
  background: var(--nh-accent-soft);
}

.nh-error {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 14px 0;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--nh-danger) 32%, transparent);
  border-radius: 9px;
  background: color-mix(in srgb, var(--nh-danger) 8%, transparent);
  color: var(--nh-danger);
  font-size: 12.5px;
}

.nh-error span {
  flex: 1;
  min-width: 0;
}

.nh-error button {
  flex: none;
  height: 26px;
  padding: 0 10px;
  border: 1px solid currentColor;
  border-radius: 7px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
}

.nh-skeleton {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 0;
  border-top: 1px solid var(--nh-border);
}

.nh-skeleton:first-child {
  border-top: 0;
}

.nh-skeleton__meta,
.nh-skeleton__title,
.nh-skeleton__line {
  display: block;
  border-radius: 5px;
  background: var(--nh-layer);
  animation: nh-pulse 1.4s ease-in-out infinite;
}

.nh-skeleton__meta {
  width: 32%;
  height: 12px;
}

.nh-skeleton__title {
  width: 72%;
  height: 15px;
}

.nh-skeleton__line {
  width: 92%;
  height: 12px;
}

@keyframes nh-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}

/* ── focus ──────────────────────────────────────────────── */

.nh-page button:focus-visible,
.nh-page a:focus-visible {
  outline: 2px solid var(--nh-accent);
  outline-offset: 2px;
}

/* ── responsive ─────────────────────────────────────────── */

@media (max-width: 820px) {
  .nh-brand-sub {
    display: none;
  }

  .nh-shell {
    flex-direction: column;
  }

  .nh-side {
    width: auto;
    padding: 8px 12px;
    border-right: 0;
    border-bottom: 1px solid var(--nh-border);
    overflow-x: auto;
    overflow-y: hidden;
  }

  .nh-nav {
    flex-direction: row;
    gap: 6px;
  }

  .nh-nav__label {
    display: none;
  }

  .nh-nav__item {
    width: auto;
    min-height: 32px;
    flex: none;
    padding: 5px 10px;
  }

  .nh-nav__count {
    display: none;
  }

  .nh-content {
    padding-top: 12px;
  }

  .nh-title {
    font-size: 19px;
  }
}

@media (max-width: 560px) {
  .nh-header {
    gap: 8px;
    padding: 10px 14px;
  }

  .nh-stats {
    display: none;
  }

  .nh-cta {
    padding: 0 10px;
  }

  .nh-content,
  .nh-scroll {
    padding-left: 14px;
    padding-right: 14px;
  }

  .nh-article__desc {
    -webkit-line-clamp: 3;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nh-page *,
  .nh-page *::before,
  .nh-page *::after {
    animation: none !important;
    transition: none !important;
  }
}
`

export function injectStyles(): void {
  if (typeof document === 'undefined') return
  if (document.getElementById(STYLE_ID) !== null) return

  const element = document.createElement('style')
  element.id = STYLE_ID
  element.dataset.pluginCss = STYLE_ID
  element.textContent = CSS
  document.head.appendChild(element)
}
