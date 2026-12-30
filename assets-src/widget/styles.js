/**
 * Full widget styles (inside the Shadow DOM, added after baseCss).
 *
 * Theme values come from CSS custom properties set on .dc (primary colour,
 * radius) and data attributes (data-scheme, data-font, data-position,
 * data-state). Logical properties keep the layout RTL safe.
 */

const dark = `--dc-surface:#161d1b;--dc-card:#1e2725;--dc-ink:#eaf0ee;--dc-ink-soft:#a6b3af;--dc-line:#2e3a37;--dc-focus:#8fc0b1;--dc-danger:#f08a78;--dc-on-danger:#17201e;--dc-overlay:rgba(0,0,0,.6);`;

export const widgetCss = `
@media (prefers-color-scheme:dark){.dc[data-scheme="auto"]{${ dark }}}
.dc[data-scheme="dark"]{${ dark }}
.dc{--dc-on-danger:#fff;--dc-primary-2:color-mix(in srgb,var(--dc-primary) 82%,#fff);--dc-card-radius:min(16px,var(--dc-radius))}

.dc-overlay{position:fixed;inset:0;z-index:99996;background:var(--dc-overlay);opacity:0;visibility:hidden;transition:opacity .25s ease,visibility 0s .25s}
.dc[data-state="pop"] .dc-overlay{opacity:1;visibility:visible;transition-delay:0s}

.dc[data-state="panel"] .dc-launcher{transform:scale(.9);opacity:0;visibility:hidden}

/* Quick-action popover. "peek" = auto-opened, no overlay; "pop" = opened by the visitor. */
.dc-pop{
	position:fixed;right:var(--dc-gap);bottom:calc(var(--dc-gap) + 72px + env(safe-area-inset-bottom,0px));z-index:99997;
	display:grid;justify-items:right;gap:10px;max-width:min(360px,calc(100vw - 2 * var(--dc-gap)));
	visibility:hidden;transition:visibility 0s .22s;
}
.dc[data-position="left"] .dc-pop{right:auto;left:var(--dc-gap);justify-items:left}
.dc:is([data-state="pop"],[data-state="peek"]) .dc-pop{visibility:visible;transition-delay:0s}
.dc-pop > *{opacity:0;transform:translateY(10px) scale(.98);transition:opacity .22s ease,transform .22s ease}
.dc:is([data-state="pop"],[data-state="peek"]) .dc-pop > *{opacity:1;transform:none}
.dc-pop > :nth-child(2){transition-delay:.03s}
.dc-pop > :nth-child(3){transition-delay:.06s}
.dc-pop > :nth-child(4){transition-delay:.09s}
.dc-pop > :nth-child(5){transition-delay:.12s}
.dc-pop > :nth-child(n+6){transition-delay:.15s}
.dc-pop-close{width:44px;height:44px;border-radius:50%;border:0;background:var(--dc-card);color:var(--dc-ink);display:grid;place-items:center;margin-block-end:6px;box-shadow:0 6px 18px rgba(0,0,0,.18)}
.dc-chip{display:block;text-decoration:none;border:0;background:var(--dc-card);color:var(--dc-ink);font-size:var(--dc-fs-button);font-weight:var(--dc-fw-button);line-height:var(--dc-lh-button);letter-spacing:var(--dc-ls-button);padding:12px 16px;border-radius:14px 14px 4px 14px;box-shadow:0 6px 18px rgba(0,0,0,.14);text-align:start}
.dc[data-position="left"] .dc-chip{border-radius:14px 14px 14px 4px}
.dc-chip:hover{background:var(--dc-surface)}
.dc-urgent{color:var(--dc-danger)}

/* Panel */
.dc-panel{
	position:fixed;right:var(--dc-gap);bottom:calc(var(--dc-gap) + env(safe-area-inset-bottom,0px));z-index:99998;
	width:400px;max-width:calc(100vw - 2 * var(--dc-gap));height:min(680px,calc(100vh - 2 * var(--dc-gap)));
	background:var(--dc-surface);border-radius:var(--dc-radius);box-shadow:0 24px 60px rgba(10,30,25,.32);
	display:flex;flex-direction:column;overflow:hidden;
	opacity:0;transform:translateY(16px) scale(.98);transform-origin:bottom right;visibility:hidden;
	transition:opacity .25s ease,transform .25s ease,visibility 0s .25s;
}
.dc[data-position="left"] .dc-panel{right:auto;left:var(--dc-gap);transform-origin:bottom left}
.dc[data-state="panel"] .dc-panel{opacity:1;transform:none;visibility:visible;transition-delay:0s}
.dc-view{display:none;flex:1;min-height:0;flex-direction:column}
.dc-view.is-active{display:flex}
.dc-icon-btn{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:inherit;display:grid;place-items:center}
.dc-icon-btn:hover{background:rgba(255,255,255,.26)}
.dc-panel :focus-visible{outline-offset:1px}

/* Home */
.dc-home{overflow-y:auto}
/* Solid primary behind all hero text (contrast); the fade only runs in the bottom padding, under the cards. */
.dc-hero{position:relative;padding:22px 22px 70px;color:var(--dc-on-primary);background:linear-gradient(180deg,var(--dc-primary) calc(100% - 70px),var(--dc-primary-2) calc(100% - 35px),var(--dc-surface) 100%)}
.dc-hero-top{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-block-end:28px;min-height:36px}
.dc-brand{font-size:var(--dc-fs-title);font-weight:var(--dc-fw-title);line-height:var(--dc-lh-title);letter-spacing:var(--dc-ls-title)}
.dc-greet{font-size:var(--dc-fs-greeting);font-weight:var(--dc-fw-greeting);line-height:var(--dc-lh-greeting);letter-spacing:var(--dc-ls-greeting);margin:0;opacity:.85}
.dc-welcome{font-size:var(--dc-fs-button);font-weight:var(--dc-fw-button);line-height:var(--dc-lh-label);letter-spacing:var(--dc-ls-label);margin:4px 0 0}
.dc-home-body{padding:0 18px 18px;margin-block-start:-50px;position:relative;display:flex;flex-direction:column;gap:14px}
.dc-ask{display:flex;align-items:center;gap:14px;width:100%;padding:16px;border:0;border-radius:var(--dc-card-radius);background:var(--dc-card);color:var(--dc-ink);text-align:start;box-shadow:0 8px 24px rgba(20,40,35,.1)}
.dc-ask strong{display:block;font-size:var(--dc-fs-body);font-weight:var(--dc-fw-title);line-height:var(--dc-lh-body);letter-spacing:var(--dc-ls-body)}
.dc-ask span span{font-size:var(--dc-fs-label);font-weight:var(--dc-fw-label);line-height:var(--dc-lh-label);letter-spacing:var(--dc-ls-label);color:var(--dc-ink-soft)}
.dc-ask svg{margin-inline-start:auto;color:var(--dc-ink-soft)}
.dc-list{margin:0;padding:0;list-style:none;background:var(--dc-card);border-radius:var(--dc-card-radius);overflow:hidden;box-shadow:0 2px 10px rgba(20,40,35,.05)}
.dc-list li + li{border-block-start:1px solid var(--dc-line)}
.dc-row{display:flex;text-decoration:none;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:15px 16px;border:0;background:none;color:var(--dc-ink);font-size:var(--dc-fs-button);font-weight:var(--dc-fw-button);line-height:var(--dc-lh-button);letter-spacing:var(--dc-ls-button);text-align:start}
.dc-row:hover{background:var(--dc-surface)}
.dc-row svg{flex:none;color:var(--dc-ink-soft)}
.dc-row.dc-urgent{color:var(--dc-danger)}
.dc-flip:dir(rtl){transform:scaleX(-1)}

/* Tabs */
.dc-tabs{display:flex;justify-content:center;gap:48px;padding:10px 0 12px;background:var(--dc-card);border-block-start:1px solid var(--dc-line)}
.dc-tab{border:0;background:none;color:var(--dc-ink-soft);display:flex;flex-direction:column;align-items:center;gap:3px;font-size:var(--dc-fs-meta);font-weight:var(--dc-fw-title);line-height:var(--dc-lh-meta);letter-spacing:var(--dc-ls-meta)}
.dc-tab[aria-selected="true"]{color:var(--dc-ink)}

/* Opt-in credit link */
.dc-credit{margin:0;padding:4px 12px 6px;background:var(--dc-card);font-size:var(--dc-fs-meta);font-weight:var(--dc-fw-meta);line-height:var(--dc-lh-meta);letter-spacing:var(--dc-ls-meta);text-align:center}
.dc-credit a{color:var(--dc-ink-soft);text-decoration:none}
.dc-credit a:hover,.dc-credit a:focus-visible{text-decoration:underline}

/* Offers */
.dc-view-head{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:20px;background:var(--dc-primary);color:var(--dc-on-primary)}
.dc-view-head h2{margin:0}
.dc-offers{flex:1;overflow-y:auto;margin:0;padding:16px;list-style:none;display:flex;flex-direction:column;gap:12px}
.dc-offer{background:var(--dc-card);border-radius:var(--dc-card-radius);padding:18px;border:1px solid var(--dc-line)}
.dc-offer h3{margin:0 0 6px}
.dc-offer p{margin:0 0 14px;color:var(--dc-ink-soft);font-size:var(--dc-fs-label);font-weight:var(--dc-fw-label);line-height:var(--dc-lh-label);letter-spacing:var(--dc-ls-label);white-space:pre-line}
.dc-offer p:last-child{margin-block-end:0}
.dc-offer.is-featured{background:linear-gradient(135deg,var(--dc-primary),var(--dc-primary-2));color:var(--dc-on-primary);border:0}
.dc-offer.is-featured p{color:inherit;opacity:.88}
.dc-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 16px;border-radius:12px;background:var(--dc-card);color:var(--dc-ink);border:1px solid var(--dc-line);font-size:var(--dc-fs-button);font-weight:var(--dc-fw-title);line-height:var(--dc-lh-button);letter-spacing:var(--dc-ls-button);text-decoration:none;text-align:center}
.dc-offer.is-featured .dc-cta{background:var(--dc-card);color:var(--dc-ink);border:0}

/* Chat */
.dc-chat-head{display:flex;align-items:center;gap:12px;padding:14px;background:var(--dc-primary);color:var(--dc-on-primary)}
.dc-chat-title{flex:1;min-width:0;font-size:var(--dc-fs-title);font-weight:var(--dc-fw-title);line-height:var(--dc-lh-title);letter-spacing:var(--dc-ls-title);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dc-avatar.sm{width:36px;height:36px;box-shadow:inset -4px -6px 10px rgba(110,140,150,.35),inset 3px 3px 8px rgba(255,255,255,.7)}
.dc-msgs{flex:1;overflow-y:auto;padding:18px 14px 8px;display:flex;flex-direction:column;gap:10px}

/* Conversation */
.dc-msg{max-width:84%;padding:11px 14px;border-radius:16px;font-size:var(--dc-fs-body);font-weight:var(--dc-fw-body);line-height:var(--dc-lh-body);letter-spacing:var(--dc-ls-body);white-space:pre-line;overflow-wrap:anywhere}
.dc-bot{align-self:flex-start;background:var(--dc-card);color:var(--dc-ink);border-end-start-radius:4px;box-shadow:0 1px 4px rgba(20,40,35,.06)}
.dc-user{align-self:flex-end;background:var(--dc-primary);color:var(--dc-on-primary);border-end-end-radius:4px}
.dc-typing{display:inline-flex;gap:4px;padding:14px 16px}
.dc-typing i{width:7px;height:7px;border-radius:50%;background:var(--dc-ink-soft);animation:dc-blink 1s infinite ease-in-out}
.dc-typing i:nth-child(2){animation-delay:.15s}
.dc-typing i:nth-child(3){animation-delay:.3s}
@keyframes dc-blink{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}
.dc-replies{display:flex;flex-wrap:wrap;gap:8px}
.dc-reply{border:1px solid var(--dc-primary);background:var(--dc-card);color:var(--dc-ink);font-size:var(--dc-fs-button);font-weight:var(--dc-fw-button);line-height:var(--dc-lh-button);letter-spacing:var(--dc-ls-button);padding:7px 13px;border-radius:999px;text-align:start}
.dc-reply:hover{background:var(--dc-primary);color:var(--dc-on-primary)}
.dc-reply.dc-urgent{border-color:var(--dc-danger);color:var(--dc-danger)}
.dc-reply.dc-urgent:hover{background:var(--dc-danger);color:var(--dc-on-danger)}
.dc-ctas{display:flex;flex-direction:column;align-items:flex-start;gap:8px;max-width:84%}
.dc-ctas .dc-cta{background:var(--dc-primary);color:var(--dc-on-primary);border:0}
.dc-ctas .dc-cta.is-urgent{background:var(--dc-danger);color:var(--dc-on-danger)}
.dc-links{display:flex;flex-direction:column;gap:8px;max-width:84%}
.dc-link{display:block;padding:11px 14px;background:var(--dc-card);border:1px solid var(--dc-line);border-radius:12px;color:var(--dc-ink);text-decoration:none;font-size:var(--dc-fs-button);font-weight:var(--dc-fw-button);line-height:var(--dc-lh-button);letter-spacing:var(--dc-ls-button)}
.dc-link:hover{border-color:var(--dc-primary)}
.dc-link small{display:block;color:var(--dc-ink-soft);font-size:var(--dc-fs-meta);font-weight:var(--dc-fw-meta);line-height:var(--dc-lh-meta);letter-spacing:var(--dc-ls-meta)}
.dc-link strong{display:block;font-size:var(--dc-fs-button);font-weight:var(--dc-fw-title);line-height:var(--dc-lh-button);letter-spacing:var(--dc-ls-button)}
.dc-link span:not(.dc-sr){display:block;margin-block-start:4px;font-size:var(--dc-fs-label);font-weight:var(--dc-fw-label);line-height:var(--dc-lh-label);letter-spacing:var(--dc-ls-label);color:var(--dc-ink-soft);overflow-wrap:anywhere}
.dc-sep{width:100%;height:1px;margin:8px 0;border:0;background:var(--dc-line)}
.dc-dot{position:absolute;inset-inline-end:-1px;inset-block-end:-1px;width:12px;height:12px;border-radius:50%;border:2px solid var(--dc-card);background:#2f8a5f}
.dc-dot.is-closed{background:#8a9591}
.dc-status{margin:0;padding:2px 8px;font-size:var(--dc-fs-label);font-weight:var(--dc-fw-label);line-height:var(--dc-lh-label);letter-spacing:var(--dc-ls-label);color:var(--dc-ink-soft);text-align:center}

/* Inline forms */
.dc-form{display:flex;flex-direction:column;gap:10px;width:100%;padding:14px;border-radius:14px;background:var(--dc-card);color:var(--dc-ink);box-shadow:0 1px 4px rgba(20,40,35,.06)}
.dc-form h3{margin:0}
.dc-field{display:flex;flex-direction:column;gap:4px}
.dc-field label{font-size:var(--dc-fs-label);font-weight:var(--dc-fw-button);line-height:var(--dc-lh-label);letter-spacing:var(--dc-ls-label);color:var(--dc-ink-soft)}
.dc-field input,.dc-field select,.dc-field textarea{width:100%;font-size:var(--dc-fs-body);font-weight:var(--dc-fw-body);line-height:var(--dc-lh-body);letter-spacing:var(--dc-ls-body);color:var(--dc-ink);background:var(--dc-surface);border:1px solid var(--dc-line);border-radius:10px;padding:9px 11px}
.dc-field textarea{resize:vertical;min-height:84px}
.dc-field input:focus-visible,.dc-field select:focus-visible,.dc-field textarea:focus-visible{outline:2px solid var(--dc-focus);outline-offset:0;border-color:transparent}
.dc-field [aria-invalid]{border-color:var(--dc-danger)}
/* Consent: the label wraps the checkbox, so the whole row (at least 24px high) is the tap target;
   the box lines up with the first line of text and the text wraps beside it (grid, so RTL mirrors). */
.dc-consent .dc-consent-label{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:10px;align-items:start;min-block-size:24px;padding-block:3px;cursor:pointer;font-size:var(--dc-fs-label);font-weight:var(--dc-fw-label);line-height:var(--dc-lh-label);letter-spacing:var(--dc-ls-label)}
.dc-field .dc-consent-label input{inline-size:18px;block-size:18px;margin:0;margin-block-start:max(0px,calc((var(--dc-lh-label) * var(--dc-fs-label) - 18px) / 2));padding:0;accent-color:var(--dc-primary);cursor:pointer}
.dc-consent a{color:inherit;text-decoration:underline}
.dc-req{color:var(--dc-danger)}
.dc-error,.dc-form-status{margin:0;font-size:var(--dc-fs-label);font-weight:var(--dc-fw-label);line-height:var(--dc-lh-label);letter-spacing:var(--dc-ls-label);color:var(--dc-danger)}
.dc-form-status:empty{display:none}
.dc-submit{border:0;border-radius:10px;padding:11px;background:var(--dc-primary);color:var(--dc-on-primary);font-size:var(--dc-fs-button);font-weight:var(--dc-fw-title);line-height:var(--dc-lh-button);letter-spacing:var(--dc-ls-button)}
.dc-submit:disabled{opacity:.7;cursor:default}
.dc-form.is-done{opacity:.6}
.dc-sr,.dc-hp{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.dc-ai-tag{flex:none;padding:2px 7px;border-radius:999px;border:1px solid currentColor;font-size:var(--dc-fs-meta);font-weight:var(--dc-fw-meta);line-height:var(--dc-lh-meta);letter-spacing:var(--dc-ls-meta)}
.dc-disclaimer{margin:0;padding:0 12px 10px;font-size:var(--dc-fs-meta);font-weight:var(--dc-fw-meta);line-height:var(--dc-lh-meta);letter-spacing:var(--dc-ls-meta);color:var(--dc-ink-soft);text-align:center;background:var(--dc-card)}
.dc-composer{display:flex;gap:8px;align-items:center;padding:10px 12px 12px;background:var(--dc-card);border-block-start:1px solid var(--dc-line)}
.dc-composer input{flex:1;min-width:0;font-size:var(--dc-fs-body);font-weight:var(--dc-fw-body);line-height:var(--dc-lh-body);letter-spacing:var(--dc-ls-body);border:1px solid var(--dc-line);background:var(--dc-surface);color:var(--dc-ink);border-radius:999px;padding:11px 16px}
.dc-composer input:focus-visible{outline:2px solid var(--dc-focus);border-color:transparent}
.dc-send{flex:none;width:42px;height:42px;border-radius:50%;border:0;background:var(--dc-primary);color:var(--dc-on-primary);display:grid;place-items:center}

/* Admin preview: contained in its host, never fixed over the page. */
.dc[data-preview]{position:absolute;inset:0;overflow:hidden}
.dc[data-preview] :is(.dc-launcher,.dc-pop,.dc-panel,.dc-overlay){position:absolute}
.dc[data-preview] .dc-panel{height:calc(100% - 2 * var(--dc-gap));max-width:calc(100% - 2 * var(--dc-gap))}
.dc[data-mobile] .dc-panel{inset:0;width:100%;max-width:none;height:100%;border-radius:0}
.dc-preview-note{position:absolute;inset-inline:16px;top:16px;z-index:100000;margin:0;padding:8px 12px;border-radius:8px;background:#1d2327;color:#fff;font-size:var(--dc-fs-meta);font-weight:var(--dc-fw-meta);line-height:var(--dc-lh-meta);letter-spacing:var(--dc-ls-meta);text-align:center}

/* At least 16px in form fields on phones and tablets, so iOS doesn't zoom in. */
@media (max-width:768px){
	.dc :is(.dc-field input,.dc-field select,.dc-field textarea,.dc-composer input){font-size:max(16px,var(--dc-fs-body))}
}
.dc[data-mobile] :is(.dc-field input,.dc-field select,.dc-field textarea,.dc-composer input){font-size:max(16px,var(--dc-fs-body))}

@media (max-width:520px){
	.dc-panel,.dc[data-position="left"] .dc-panel{inset:0;width:100%;max-width:none;height:100%;border-radius:0;padding-block:env(safe-area-inset-top,0px) env(safe-area-inset-bottom,0px)}
}
`;
