/**
 * ==========================================================================
 * MINIMALIST SHARED EDITORIAL COMPONENTS (v5 — Single-Page 4-Item Nav)
 * ==========================================================================
 */

window.PORTFOLIO_UI = (() => {
    const NAV_ITEMS = [
        { key: "home", href: "#home" },
        { key: "about", href: "#about" },
        { key: "work", href: "#work" },
        { key: "contact", href: "#contact" }
    ];

    const ICONS = {
        arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
        external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
        download: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
        menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></svg>`,
        close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
        doc: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></svg>`,
        camera: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
        mapPin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
        copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
        printer: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>`
    };

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function renderHeader(activeSection, lang) {
        const dict = window.PORTFOLIO_I18N[lang];
        const headerEl = document.getElementById("site-header");
        if (!headerEl) return;

        // Header bar removed per user request; preserve skip link + floating EN | हिन्दी switcher only
        headerEl.innerHTML = `
            <a class="skip-link" href="#main-content">${escapeHtml(dict.skipToContent)}</a>
            <div class="floating-lang-bar">
                <div class="lang-switcher" role="group" aria-label="${escapeHtml(dict.langSwitcherLabel)}">
                    <button type="button" class="lang-btn" data-lang-switch="en" aria-pressed="${lang === "en" ? "true" : "false"}">EN</button>
                    <button type="button" class="lang-btn" data-lang-switch="hi" aria-pressed="${lang === "hi" ? "true" : "false"}">हिन्दी</button>
                </div>
            </div>
        `;
    }

    function getFooterMarkup(lang) {
        const dict = window.PORTFOLIO_I18N[lang];
        const data = window.PORTFOLIO_DATA;
        const isEditor = document.body.dataset.page === "editor";
        const hrefPrefix = isEditor ? "index.html" : "";
        const pagerPages = (dict.pager && dict.pager.pages) || [];
        const linksHtml = isEditor || !pagerPages.length
            ? NAV_ITEMS.map(item => `<li><a href="${hrefPrefix}${item.href}">${escapeHtml(dict.nav[item.key])}</a></li>`).join("")
            : pagerPages.map((p, idx) => `<li><a href="#${p.id}" data-go-page="${idx}">${escapeHtml(p.short)}</a></li>`).join("");

        return `
            <footer class="site-footer">
                <div class="container">
                    <div class="footer-grid">
                        <div>
                            <div class="display-type" style="color: var(--ink-on-dark); font-size: 1.5rem;">${escapeHtml(data.profile.name[lang])}</div>
                            <p style="margin-top: 6px; font-size: 0.9rem; color: var(--ink-on-dark);">${escapeHtml(dict.footer.tagline)}</p>
                            <p style="margin-top: 10px; font-size: 0.85rem; color: var(--ink-on-dark-muted); max-width: 44ch; line-height: 1.6;">${escapeHtml(dict.footer.description)}</p>
                        </div>
                        <div>
                            <h2 class="footer-heading">${escapeHtml(dict.footer.navHeading)}</h2>
                            <ul class="footer-links">${linksHtml}</ul>
                        </div>
                        <div>
                            <h2 class="footer-heading">${escapeHtml(dict.footer.connectHeading)}</h2>
                            <ul class="footer-links" style="grid-template-columns: 1fr;">
                                <li><a href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.contact.email)}" target="_blank" rel="noopener noreferrer" class="footer-email-link">${escapeHtml(dict.contact.emailAction)}</a></li>
                                <li><a href="${escapeHtml(data.contact.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.contact.linkedinLabel)}</a></li>
                                <li><a href="${escapeHtml(data.contact.instagramUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.contact.instagramLabel)}</a></li>
                                <li><a href="${escapeHtml(data.contact.facebookUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.contact.facebookLabel)}</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <span>${escapeHtml(dict.footer.copyright)}</span>
                    </div>
                </div>
            </footer>
        `;
    }

    function renderFooter(lang) {
        const footerEl = document.getElementById("site-footer");
        if (!footerEl) return;
        const isPagedHome = document.body.dataset.page !== "editor";
        if (isPagedHome) {
            footerEl.innerHTML = "";
            return;
        }
        footerEl.innerHTML = getFooterMarkup(lang);
    }

    function renderProjectActions(links, lang) {
        if (!links || links.length === 0) return "";
        const dict = window.PORTFOLIO_I18N[lang];
        return `
            <div class="project-actions">
                ${links.map(link => {
                    const isPdf = link.url.toLowerCase().endsWith(".pdf");
                    if (isPdf) {
                        return `
                            <span style="display: inline-flex; align-items: stretch; gap: 3px;">
                                <button type="button" class="btn btn-primary btn-sm" data-open-pdf="${escapeHtml(link.url)}" data-pdf-title="${escapeHtml(link.label[lang])}">
                                    ${ICONS.doc}
                                    <span>${escapeHtml(link.label[lang])}</span>
                                </button>
                                <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-sm" aria-label="${escapeHtml(link.label[lang])} — ${escapeHtml(dict.ctas.openNewTab)}">
                                    ${ICONS.external}
                                </a>
                            </span>
                        `;
                    }
                    return `
                        <a href="${escapeHtml(link.url)}"${link.external ? ' target="_blank" rel="noopener noreferrer"' : ""} class="btn btn-subtle btn-sm">
                            <span>${escapeHtml(link.label[lang])}</span>
                            ${link.external ? ICONS.external : ICONS.arrowRight}
                        </a>
                    `;
                }).join("")}
            </div>
        `;
    }

    function renderProjectTile(project, lang) {
        const isPlaceholder = project.status === "placeholder";
        let visualHtml = "";

        if (project.mediaType === "logo") {
            visualHtml = `
                <div class="project-visual-plate">
                    <div class="project-logo-mat">
                        <img src="${escapeHtml(project.mediaSrc)}" alt="${escapeHtml(project.mediaAlt[lang])}">
                    </div>
                </div>
            `;
        } else if (project.mediaType === "typographic") {
            visualHtml = `
                <div class="project-visual-plate is-dark">
                    <span class="t-meta" style="color: var(--ink-on-dark-muted);">${escapeHtml(project.typographicBadge[lang])}</span>
                    <div class="display-type" style="font-size: clamp(1.35rem, 2vw, 1.8rem); color: var(--ink-on-dark); margin-top: 8px; line-height: 1.2;">${escapeHtml(project.typographicTitle[lang])}</div>
                </div>
            `;
        } else {
            visualHtml = `
                <div class="project-visual-plate" style="align-items: flex-start; justify-content: flex-end;">
                    ${ICONS.doc}
                    <span class="t-support" style="margin-top: 8px; color: var(--ink-muted); font-weight: 500;">${escapeHtml(project.placeholderLabel[lang])}</span>
                </div>
            `;
        }

        return `
            <article class="project-item" data-categories="${escapeHtml(project.categories.join(" "))}">
                ${visualHtml}
                <div style="margin-top: 18px;">
                    <span class="editorial-tag ${isPlaceholder ? "editorial-tag-dashed" : ""}">${escapeHtml(project.primaryTag[lang])}</span>
                    <h3 class="t-subheading" style="margin-top: 10px;">${escapeHtml(project.title[lang])}</h3>
                    <p class="t-support" style="margin-top: 8px;">${escapeHtml(project.description[lang])}</p>
                    <div class="micro-tag-row">
                        ${project.tags[lang].map(t => `<span class="micro-tag">${escapeHtml(t)}</span>`).join("")}
                    </div>
                    ${renderProjectActions(project.links, lang)}
                </div>
            </article>
        `;
    }

    function renderEventLedger(events, lang) {
        const dict = window.PORTFOLIO_I18N[lang];
        return `
            <div class="event-ledger">
                ${events.map((ev, idx) => `
                    <article class="event-row">
                        <div class="event-num">${String(idx + 1).padStart(2, "0")}</div>
                        <div>
                            <h3 class="t-subheading">${escapeHtml(ev.title[lang])}</h3>
                            <span class="t-meta" style="display: inline-flex; align-items: center; gap: 5px; margin-top: 4px;">
                                ${ICONS.mapPin}
                                <span>${escapeHtml(ev.location[lang])}</span>
                            </span>
                        </div>
                        <p class="t-support">${escapeHtml(ev.description[lang])}</p>
                        <div class="event-status-col">
                            ${ev.photo
                                ? `<span class="status-note">${ICONS.camera}<span>${escapeHtml(ev.title[lang])}</span></span>`
                                : `<span class="status-note">${ICONS.camera}<span>${escapeHtml(dict.work.eventPhotoPending)}</span></span>`
                            }
                            ${ev.reportUrl
                                ? `<a href="${escapeHtml(ev.reportUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-sm">${ICONS.doc}<span>${escapeHtml(ev.title[lang])}</span>${ICONS.external}</a>`
                                : `<span class="status-note">${ICONS.doc}<span>${escapeHtml(dict.work.eventReportPending)}</span></span>`
                            }
                        </div>
                    </article>
                `).join("")}
            </div>
        `;
    }

    function renderSharedModals(lang) {
        const dict = window.PORTFOLIO_I18N[lang];
        const data = window.PORTFOLIO_DATA;
        let root = document.getElementById("shared-modals-root");
        if (!root) {
            root = document.createElement("div");
            root.id = "shared-modals-root";
            document.body.appendChild(root);
        }

        const hasPdf = Boolean(data.profile.resumePdfUrl);

        root.innerHTML = `
            <div class="modal-backdrop" id="cv-modal" role="dialog" aria-modal="true" aria-labelledby="cv-modal-title">
                <div class="modal-panel">
                    <div class="modal-header modal-no-print">
                        <div>
                            <h2 id="cv-modal-title" class="t-subheading">${escapeHtml(dict.cvModal.title)}</h2>
                        </div>
                        <button type="button" class="modal-close-btn" id="cv-modal-close" aria-label="${escapeHtml(dict.ctas.closeModal)}">
                            ${ICONS.close}
                        </button>
                    </div>

                    <div class="placeholder-note modal-no-print" style="margin-bottom: 24px;">
                        ${escapeHtml(hasPdf ? dict.cvModal.downloadReadyNotice : dict.cvModal.pendingNotice)}
                    </div>

                    <div class="cv-sheet">
                        <div style="border-bottom: 1px solid var(--rule-strong); padding-bottom: 16px; margin-bottom: 20px;">
                            <h3 class="t-section-heading">${escapeHtml(data.profile.name[lang])}</h3>
                            <p style="font-weight: 500; margin-top: 6px; color: var(--accent);">${escapeHtml(data.profile.headline[lang])}</p>
                            <p class="t-support" style="margin-top: 6px; color: var(--ink-muted);">
                                ${escapeHtml(data.profile.location[lang])} · ${escapeHtml(data.contact.email)} · ${escapeHtml(data.profile.languages[lang].join(", "))}
                            </p>
                        </div>

                        <div style="margin-bottom: 20px;">
                            <h4 class="t-meta" style="margin-bottom: 8px;">${escapeHtml(dict.about.academicHeading)}</h4>
                            ${data.education.map(edu => `
                                <div style="margin-bottom: 8px;">
                                    <strong>${escapeHtml(edu.degree[lang])}</strong> · ${escapeHtml(edu.institution[lang])} (${escapeHtml(edu.period[lang])})
                                </div>
                            `).join("")}
                        </div>

                        <div style="margin-bottom: 20px;">
                            <h4 class="t-meta" style="margin-bottom: 8px;">${escapeHtml(dict.work.newsroomHeading)}</h4>
                            ${data.experience.map(exp => `
                                <div style="margin-bottom: 8px;">
                                    <strong>${escapeHtml(exp.title[lang])}</strong> · ${escapeHtml(exp.type[lang])}
                                </div>
                            `).join("")}
                        </div>

                        <div style="margin-bottom: 20px;">
                            <h4 class="t-meta" style="margin-bottom: 8px;">${escapeHtml(dict.about.trainingHeading)}</h4>
                            <ul class="clean-list" style="grid-template-columns: 1fr;">
                                ${data.training.map(tr => `<li><strong>${escapeHtml(tr.title[lang])}</strong> · ${escapeHtml(tr.provider[lang])}</li>`).join("")}
                            </ul>
                        </div>

                        <div>
                            <h4 class="t-meta" style="margin-bottom: 6px;">${escapeHtml(dict.about.skillsHeading)}</h4>
                            <p class="t-support">${escapeHtml(data.skills.map(s => s.category[lang]).join(" · "))}</p>
                        </div>
                    </div>

                    <div class="modal-no-print" style="margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--rule-hairline); display: flex; flex-wrap: wrap; gap: 12px;">
                        ${hasPdf ? `<a href="${escapeHtml(data.profile.resumePdfUrl)}" download class="btn btn-primary">${ICONS.download}<span>${escapeHtml(dict.cvModal.downloadPdfBtn)}</span></a>` : ""}
                        <button type="button" class="btn btn-primary" id="cv-print-btn">${ICONS.printer}<span>${escapeHtml(dict.ctas.printCv)}</span></button>
                        <a href="#contact" class="btn btn-secondary" id="cv-request-link">${ICONS.arrowRight}<span>${escapeHtml(dict.ctas.requestCv)}</span></a>
                    </div>
                </div>
            </div>

            <div class="modal-backdrop" id="pdf-modal" role="dialog" aria-modal="true" aria-labelledby="pdf-modal-title">
                <div class="modal-panel modal-panel-wide">
                    <div class="modal-header">
                        <div>
                            <h2 id="pdf-modal-title" class="t-subheading"></h2>
                        </div>
                        <div style="display: flex; gap: 8px; align-items: center;">
                            <a id="pdf-external-link" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-sm">${ICONS.external}<span>${escapeHtml(dict.ctas.openNewTab)}</span></a>
                            <button type="button" class="modal-close-btn" id="pdf-modal-close" aria-label="${escapeHtml(dict.ctas.closeModal)}">${ICONS.close}</button>
                        </div>
                    </div>
                    <iframe id="pdf-viewer-frame" class="pdf-frame" title="Document Preview"></iframe>
                    <img id="pdf-viewer-img" class="pdf-frame" style="display: none; width: 100%; height: auto; max-height: 70vh; object-fit: contain; background: #fff;" alt="">
                </div>
            </div>

            <div class="toast-banner" id="toast-banner" role="status" aria-live="polite"></div>
        `;
    }

    return {
        ICONS,
        escapeHtml,
        renderHeader,
        renderFooter,
        getFooterMarkup,
        renderProjectTile,
        renderProjectActions,
        renderEventLedger,
        renderSharedModals
    };
})();
