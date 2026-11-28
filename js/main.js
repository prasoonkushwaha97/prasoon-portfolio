/**
 * ==========================================================================
 * PAGED EDITORIAL PORTFOLIO CONTROLLER (v17)
 * 7 Editorial Chapters · Keys 1–7 · Unique Per-Page Line-Art Watermarks
 * ==========================================================================
 */

(() => {
    const PAGE_IDS = [
        "home",
        "why-journalism",
        "about",
        "timeline",
        "skills",
        "work",
        "contact"
    ];

    let currentPageIndex = 0;
    let isTransitioning = false;
    let wheelAccum = 0;
    let wheelResetTimer = null;
    let boundaryReachedAt = 0;
    let lastBoundaryKey = "";
    let touchStartY = 0;
    let touchStartX = 0;
    let globalListenersBound = false;
    let lastFocusedBeforeModal = null;

    function showToast(message) {
        const toast = document.getElementById("toast-banner");
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("is-visible");
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => {
            toast.classList.remove("is-visible");
        }, 2800);
    }

    function getPages() {
        return Array.from(document.querySelectorAll("[data-editorial-page]"));
    }

    function getScrollEl(pageEl) {
        return pageEl?.querySelector(".editorial-page-scroller") || pageEl;
    }

    function isAnyModalOpen() {
        return Boolean(document.querySelector("#cv-modal.is-open, #pdf-modal.is-open"));
    }

    function syncPageStates(resetScroll = false) {
        const pages = getPages();
        pages.forEach((sec, idx) => {
            let state = "future";
            if (idx < currentPageIndex) state = "past";
            else if (idx === currentPageIndex) state = "active";
            sec.setAttribute("data-page-state", state);
            sec.setAttribute("aria-hidden", idx === currentPageIndex ? "false" : "true");
            if (idx === currentPageIndex && resetScroll) {
                const scroller = getScrollEl(sec);
                if (scroller) scroller.scrollTop = 0;
            }
        });

        const lang = window.I18N_CONTROLLER.getLanguage();
        const dict = window.PORTFOLIO_I18N[lang];
        const meta = dict.pager?.pages?.[currentPageIndex] || { short: "" };

        const counterEl = document.getElementById("page-rail-counter");
        const labelEl = document.getElementById("page-rail-label");
        const prevBtn = document.getElementById("page-rail-prev");
        const nextBtn = document.getElementById("page-rail-next");

        if (counterEl) {
            counterEl.textContent = `${String(currentPageIndex + 1).padStart(2, "0")} / ${String(PAGE_IDS.length).padStart(2, "0")}`;
        }
        if (labelEl) {
            labelEl.textContent = meta.short;
        }
        if (prevBtn) prevBtn.disabled = currentPageIndex <= 0;
        if (nextBtn) nextBtn.disabled = currentPageIndex >= PAGE_IDS.length - 1;

        document.querySelectorAll("[data-page-dot]").forEach(dot => {
            const idx = Number(dot.getAttribute("data-page-dot"));
            const active = idx === currentPageIndex;
            dot.classList.toggle("is-active", active);
            dot.setAttribute("aria-current", active ? "page" : "false");
        });
    }

    function goToPage(targetIndex, { immediate = false } = {}) {
        const clamped = Math.max(0, Math.min(PAGE_IDS.length - 1, Number(targetIndex)));
        if (Number.isNaN(clamped)) return;
        if (clamped === currentPageIndex && !immediate) return;

        const dir = clamped >= currentPageIndex ? "down" : "up";
        const pages = getPages();
        const prevEl = pages[currentPageIndex];
        pages.forEach(p => p.classList.remove("is-leaving"));

        const stage = document.querySelector(".page-stage");
        if (stage) {
            stage.setAttribute("data-dir", dir);
            if (immediate) stage.classList.add("no-page-transition");
        }

        if (!immediate && prevEl && prevEl !== pages[clamped]) {
            prevEl.classList.add("is-leaving");
            clearTimeout(goToPage._leaveTimer);
            goToPage._leaveTimer = setTimeout(() => {
                prevEl.classList.remove("is-leaving");
            }, 860);
        }

        currentPageIndex = clamped;
        boundaryReachedAt = 0;
        lastBoundaryKey = "";
        wheelAccum = 0;

        if (!immediate) {
            isTransitioning = true;
            clearTimeout(goToPage._lockTimer);
            goToPage._lockTimer = setTimeout(() => {
                isTransitioning = false;
            }, 780);
        }

        syncPageStates(true);

        if (immediate && stage) {
            stage.offsetHeight;
            stage.classList.remove("no-page-transition");
        }
    }

    function goToTargetId(hashOrId) {
        const cleanId = String(hashOrId || "").replace(/^#/, "");
        const idx = PAGE_IDS.indexOf(cleanId);
        if (idx !== -1) {
            goToPage(idx);
            return true;
        }
        return false;
    }

    function nextPage() {
        if (currentPageIndex < PAGE_IDS.length - 1) {
            goToPage(currentPageIndex + 1);
            return true;
        }
        return false;
    }

    function prevPage() {
        if (currentPageIndex > 0) {
            goToPage(currentPageIndex - 1);
            return true;
        }
        return false;
    }

    window.PORTFOLIO_PAGER = {
        goToPage,
        goToTargetId,
        nextPage,
        prevPage,
        getCurrentPage: () => currentPageIndex,
        getPageCount: () => PAGE_IDS.length,
        getPageIds: () => [...PAGE_IDS]
    };

    function bindGlobalPagerEvents() {
        if (globalListenersBound) return;
        globalListenersBound = true;

        window.addEventListener("wheel", (e) => {
            if (document.body.dataset.page === "editor" || isAnyModalOpen()) return;
            const activeSec = getPages()[currentPageIndex];
            const scroller = getScrollEl(activeSec);
            if (!scroller) return;

            const delta = e.deltaY;
            if (Math.abs(delta) < 2) return;

            const canScroll = scroller.scrollHeight > scroller.clientHeight + 8;
            const atTop = scroller.scrollTop <= 4;
            const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;

            if (canScroll) {
                if (delta > 0 && !atBottom) {
                    lastBoundaryKey = "";
                    wheelAccum = 0;
                    return;
                }
                if (delta < 0 && !atTop) {
                    lastBoundaryKey = "";
                    wheelAccum = 0;
                    return;
                }
                const key = `${currentPageIndex}:${delta > 0 ? "down" : "up"}`;
                const now = performance.now();
                if (lastBoundaryKey !== key) {
                    lastBoundaryKey = key;
                    boundaryReachedAt = now;
                    return;
                }
                if (now - boundaryReachedAt < 180) return;
            }

            e.preventDefault();
            if (isTransitioning) return;

            wheelAccum += delta;
            clearTimeout(wheelResetTimer);
            wheelResetTimer = setTimeout(() => {
                wheelAccum = 0;
            }, 160);

            if (Math.abs(wheelAccum) >= 28) {
                const dir = wheelAccum > 0 ? 1 : -1;
                wheelAccum = 0;
                if (dir > 0) nextPage();
                else prevPage();
            }
        }, { passive: false });

        window.addEventListener("touchstart", (e) => {
            if (document.body.dataset.page === "editor" || isAnyModalOpen()) return;
            if (e.touches.length !== 1) return;
            touchStartY = e.touches[0].clientY;
            touchStartX = e.touches[0].clientX;
        }, { passive: true });

        window.addEventListener("touchend", (e) => {
            if (document.body.dataset.page === "editor" || isAnyModalOpen()) return;
            if (!e.changedTouches.length || isTransitioning) return;
            const dy = touchStartY - e.changedTouches[0].clientY;
            const dx = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(dy) < 46 || Math.abs(dy) < Math.abs(dx)) return;

            const activeSec = getPages()[currentPageIndex];
            const scroller = getScrollEl(activeSec);
            if (!scroller) return;
            const canScroll = scroller.scrollHeight > scroller.clientHeight + 8;
            const atTop = scroller.scrollTop <= 6;
            const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 6;

            if (dy > 0 && (!canScroll || atBottom)) {
                nextPage();
            } else if (dy < 0 && (!canScroll || atTop)) {
                prevPage();
            }
        }, { passive: true });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeCvModal();
                closePdfModal();
                return;
            }

            if (document.body.dataset.page === "editor" || isAnyModalOpen()) return;
            if (e.ctrlKey || e.altKey || e.metaKey) return;

            const activeEl = document.activeElement;
            const tag = (activeEl && activeEl.tagName) || "";
            if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || activeEl?.isContentEditable) return;

            if (e.key >= "1" && e.key <= "7") {
                e.preventDefault();
                goToPage(Number(e.key) - 1);
                return;
            }

            if (e.key === "e" || e.key === "E") {
                e.preventDefault();
                if (window.I18N_CONTROLLER.getLanguage() !== "en") {
                    window.I18N_CONTROLLER.setLanguage("en");
                }
                return;
            }

            if (e.key === "h" || e.key === "H") {
                e.preventDefault();
                if (window.I18N_CONTROLLER.getLanguage() !== "hi") {
                    window.I18N_CONTROLLER.setLanguage("hi");
                }
                return;
            }

            if (e.key === "ArrowDown" || e.key === "PageDown") {
                e.preventDefault();
                const scroller = getScrollEl(getPages()[currentPageIndex]);
                if (!scroller) {
                    nextPage();
                    return;
                }
                const canScroll = scroller.scrollHeight > scroller.clientHeight + 8;
                const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 8;
                if (!canScroll || atBottom) {
                    nextPage();
                } else {
                    const step = e.key === "PageDown" ? Math.round(scroller.clientHeight * 0.82) : 140;
                    scroller.scrollBy({ top: step, behavior: "smooth" });
                }
            } else if (e.key === "ArrowUp" || e.key === "PageUp") {
                e.preventDefault();
                const scroller = getScrollEl(getPages()[currentPageIndex]);
                if (!scroller) {
                    prevPage();
                    return;
                }
                const canScroll = scroller.scrollHeight > scroller.clientHeight + 8;
                const atTop = scroller.scrollTop <= 8;
                if (!canScroll || atTop) {
                    prevPage();
                } else {
                    const step = e.key === "PageUp" ? Math.round(scroller.clientHeight * 0.82) : 140;
                    scroller.scrollBy({ top: -step, behavior: "smooth" });
                }
            }
        });

        document.addEventListener("click", (e) => {
            if (document.body.dataset.page === "editor") return;
            const pageBtn = e.target.closest("[data-go-page]");
            if (pageBtn) {
                e.preventDefault();
                goToPage(Number(pageBtn.getAttribute("data-go-page")));
                return;
            }

            const anchor = e.target.closest('a[href^="#"]');
            if (!anchor) return;
            const href = anchor.getAttribute("href");
            if (href && href.length > 1) {
                const clean = href.slice(1);
                if (PAGE_IDS.includes(clean)) {
                    e.preventDefault();
                    goToTargetId(clean);
                }
            }
        });

        window.addEventListener("hashchange", () => {
            if (location.hash) goToTargetId(location.hash);
        });
    }

    function bindHeaderInteractions() {
        document.querySelectorAll("[data-lang-switch]").forEach(btn => {
            btn.addEventListener("click", () => {
                const targetLang = btn.getAttribute("data-lang-switch");
                if (targetLang !== window.I18N_CONTROLLER.getLanguage()) {
                    window.I18N_CONTROLLER.setLanguage(targetLang);
                }
            });
        });
    }

    function openCvModal() {
        const data = window.PORTFOLIO_DATA;
        if (data.profile.resumePdfUrl) {
            const lang = window.I18N_CONTROLLER.getLanguage();
            openPdfModal(data.profile.resumePdfUrl, window.PORTFOLIO_I18N[lang].cvModal.title);
            return;
        }
        const modal = document.getElementById("cv-modal");
        if (!modal) return;
        lastFocusedBeforeModal = document.activeElement;
        modal.classList.add("is-open");
        document.body.style.overflow = "hidden";
        document.getElementById("cv-modal-close")?.focus();
    }

    function closeCvModal() {
        const modal = document.getElementById("cv-modal");
        if (!modal || !modal.classList.contains("is-open")) return;
        modal.classList.remove("is-open");
        document.body.style.overflow = "";
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
            lastFocusedBeforeModal.focus();
        }
    }

    function openPdfModal(url, title) {
        const modal = document.getElementById("pdf-modal");
        const titleEl = document.getElementById("pdf-modal-title");
        const frameEl = document.getElementById("pdf-viewer-frame");
        const imgEl = document.getElementById("pdf-viewer-img");
        const extEl = document.getElementById("pdf-external-link");
        if (!modal || !frameEl) return;

        lastFocusedBeforeModal = document.activeElement;
        if (titleEl) titleEl.textContent = title;
        const isImg = /\.(jpe?g|png|webp)$/i.test(url);
        if (isImg && imgEl) {
            frameEl.style.display = "none";
            frameEl.src = "";
            imgEl.style.display = "block";
            imgEl.src = url;
            imgEl.alt = title || "";
        } else {
            if (imgEl) {
                imgEl.style.display = "none";
                imgEl.src = "";
            }
            frameEl.style.display = "block";
            frameEl.src = url;
        }
        if (extEl) extEl.href = url;
        modal.classList.add("is-open");
        document.body.style.overflow = "hidden";
        document.getElementById("pdf-modal-close")?.focus();
    }

    function closePdfModal() {
        const modal = document.getElementById("pdf-modal");
        const frameEl = document.getElementById("pdf-viewer-frame");
        const imgEl = document.getElementById("pdf-viewer-img");
        if (!modal || !modal.classList.contains("is-open")) return;
        modal.classList.remove("is-open");
        if (frameEl) frameEl.src = "";
        if (imgEl) imgEl.src = "";
        document.body.style.overflow = "";
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
            lastFocusedBeforeModal.focus();
        }
    }

    function bindModalEvents() {
        document.querySelectorAll("[data-open-cv]").forEach(btn => {
            btn.addEventListener("click", openCvModal);
        });
        document.querySelectorAll("[data-open-pdf]").forEach(btn => {
            btn.addEventListener("click", () => {
                openPdfModal(btn.getAttribute("data-open-pdf"), btn.getAttribute("data-pdf-title") || "PDF");
            });
        });
        document.getElementById("cv-modal-close")?.addEventListener("click", closeCvModal);
        document.getElementById("cv-print-btn")?.addEventListener("click", () => window.print());
        document.getElementById("cv-request-link")?.addEventListener("click", () => {
            closeCvModal();
            goToTargetId("contact");
        });
        document.getElementById("cv-modal")?.addEventListener("click", (e) => {
            if (e.target.id === "cv-modal") closeCvModal();
        });
        document.getElementById("pdf-modal-close")?.addEventListener("click", closePdfModal);
        document.getElementById("pdf-modal")?.addEventListener("click", (e) => {
            if (e.target.id === "pdf-modal") closePdfModal();
        });
    }

    // 7 Distinct Bespoke Monochrome Fine-Art Etching Watermarks (Journalism, Media & Public Policy)
    const WATERMARK_ASSETS = {
        home: "assets/wm-hero-special.png",
        why: "assets/wm-why.png",
        about: "assets/wm-approach.png",
        timeline: "assets/wm-hero.png",
        skills: "assets/wm-skills-editorial.png",
        work: "assets/wm-work.png",
        contact: "assets/wm-contact.png"
    };

    function renderPageWatermark(key, extraClass = "") {
        const asset = WATERMARK_ASSETS[key];
        return `<div class="page-watermark${extraClass ? ` ${extraClass}` : ""}" aria-hidden="true"><img src="${asset}" alt=""></div>`;
    }

    // ----------------------------------------------------------------------
    // 7-Spread Editorial Paged Document Builder
    // ----------------------------------------------------------------------
    function buildPortfolioDocument(lang) {
        const dict = window.PORTFOLIO_I18N[lang];
        const data = window.PORTFOLIO_DATA;
        const ui = window.PORTFOLIO_UI;
        const esc = ui.escapeHtml;

        const displayName = lang === "en" ? data.profile.name.en.toUpperCase() : data.profile.name.hi;
        const chapters = dict.pager.pages.slice(1); // 02..07 chapters

        return `
            <div class="page-stage" data-dir="down">
                <!-- ========================================================
                     PAGE 1: HERO — Prasoon Kushwaha
                     ======================================================== -->
                <section id="home" class="editorial-page hero-editorial" data-editorial-page="0">
                    ${renderPageWatermark("home")}
                    <div class="editorial-page-scroller">
                    <div class="editorial-page-inner">
                        <div class="container">
                            <div class="grid-12" style="align-items: stretch;">
                                <div class="col-7 hero-left-col">
                                    <div class="hero-copy-block">
                                        <h1 class="t-hero-name">${esc(displayName)}</h1>
                                        <p class="hero-headline-meta">${esc(data.profile.headline[lang])}</p>
                                        <p class="hero-intro-copy">${esc(data.profile.positioning[lang])}</p>
                                    </div>

                                    <div class="hero-cta-row">
                                        <a href="#work" class="btn btn-primary" data-go-page="5">
                                            <span>${esc(dict.ctas.exploreWork)}</span>
                                            ${ui.ICONS.arrowRight}
                                        </a>
                                    </div>

                                    <div class="hero-chapter-index">
                                        <div class="hero-chapter-grid">
                                            ${chapters.map((ch, i) => `
                                                <button type="button" class="hero-chapter-link" data-go-page="${i + 1}">
                                                    <span class="hero-chapter-num">${String(i + 2).padStart(2, "0")}</span>
                                                    <span class="hero-chapter-name">${esc(ch.short)}</span>
                                                </button>
                                            `).join("")}
                                        </div>
                                    </div>
                                </div>

                                <figure class="col-5 portrait-figure">
                                    <div class="portrait-frame">
                                        <img src="${esc(data.profile.portrait.src)}" alt="${esc(data.profile.portrait.alt[lang])}">
                                    </div>
                                </figure>
                            </div>
                        </div>
                    </div>
                    </div>
                </section>

                <!-- ========================================================
                     PAGE 2: WHY JOURNALISM
                     ======================================================== -->
                <section id="why-journalism" class="editorial-page section-dark" data-editorial-page="1">
                    ${renderPageWatermark("why", "is-watermark-left")}
                    <div class="editorial-page-scroller">
                    <div class="editorial-page-inner">
                        <div class="container">
                            <div class="grid-12" style="align-items: start;">
                                <div class="col-4">
                                    <h2 class="t-page-title" style="color: var(--ink-on-dark);">${esc(dict.about.philosophyHeading)}</h2>
                                </div>
                                <blockquote class="col-8">
                                    <div class="philosophy-quote-block">
                                        ${data.philosophy.quote[lang].map(p => `<p>“${esc(p)}”</p>`).join("")}
                                    </div>
                                </blockquote>
                            </div>
                        </div>
                    </div>
                    </div>
                </section>

                <!-- ========================================================
                     PAGE 3: INTELLECTUAL BACKGROUND & APPROACH
                     ======================================================== -->
                <section id="about" class="editorial-page section-ivory" data-editorial-page="2">
                    ${renderPageWatermark("about")}
                    <div class="editorial-page-scroller">
                    <div class="editorial-page-inner">
                        <div class="container">
                            <div class="grid-12" style="align-items: start;">
                                <div class="col-7">
                                    <h2 class="t-section-heading">${esc(dict.about.introHeading)}</h2>
                                    <div style="margin-top: 20px; display: flex; flex-direction: column; gap: 16px;">
                                        ${data.philosophy.introduction[lang].map(p => `<p class="t-body">${esc(p)}</p>`).join("")}
                                    </div>
                                </div>
                                <div class="col-5">
                                    <h3 class="t-subheading" style="padding-top: 20px; border-top: 1px solid var(--rule-strong);">${esc(dict.about.aspirationsHeading)}</h3>
                                    <ul class="clean-list" style="grid-template-columns: 1fr; margin-top: 14px; gap: 10px;">
                                        ${data.philosophy.aspirations[lang].map(a => `<li>${esc(a)}</li>`).join("")}
                                    </ul>
                                </div>
                            </div>

                            <div style="margin-top: clamp(28px, 4vw, 44px);">
                                <h3 class="t-subheading" style="margin-bottom: 14px;">${esc(dict.about.interestsHeading)}</h3>
                                <div class="interests-ruled-grid">
                                    ${data.interests.map((item, i) => `
                                        <div class="interest-cell">
                                            <span class="interest-num">${String(i + 1).padStart(2, "0")}</span>
                                            <span style="font-weight: 500; font-size: 0.9rem;">${esc(item[lang])}</span>
                                        </div>
                                    `).join("")}
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </section>

                <!-- ========================================================
                     PAGE 4: ACADEMIC TIMELINE
                     ======================================================== -->
                <section id="timeline" class="editorial-page section-ivory-alt" data-editorial-page="3">
                    ${renderPageWatermark("timeline")}
                    <div class="editorial-page-scroller">
                    <div class="editorial-page-inner">
                        <div class="container">
                            <div class="grid-12" style="align-items: start;">
                                <div class="col-6">
                                    <h2 class="t-section-heading" style="margin-bottom: 18px;">${esc(dict.about.timelineHeading)}</h2>

                                    <div class="timeline-editorial compact-timeline">
                                        ${data.education.map(edu => `
                                            <article class="timeline-node">
                                                <div class="timeline-marker" aria-hidden="true"></div>
                                                <span class="t-meta">${esc(edu.period[lang])} · ${esc(edu.level[lang])}</span>
                                                <h3 class="t-subheading" style="margin-top: 6px; font-size: clamp(1.3rem, 1.8vw, 1.65rem);">${esc(edu.institution[lang])}</h3>
                                                <p style="font-weight: 500; color: var(--accent); margin-top: 4px; font-size: 0.96rem;">${esc(edu.degree[lang])}</p>
                                                <p class="t-support" style="margin-top: 8px;">${esc(edu.description[lang])}</p>
                                                <dl class="timeline-meta-grid" style="margin-top: 10px; padding-top: 10px;">
                                                    ${edu.facts.map(f => `
                                                        <div>
                                                            <dt>${esc(f.label[lang])}</dt>
                                                            <dd>${esc(f.value[lang]).replace(/\n/g, "<br>")}</dd>
                                                        </div>
                                                    `).join("")}
                                                </dl>
                                            </article>
                                        `).join("")}
                                    </div>
                                </div>

                                <div class="col-6 training-col-offset">
                                    <h2 class="t-section-heading" style="font-size: clamp(1.55rem, 2.3vw, 2.15rem);">${esc(dict.about.trainingHeading)}</h2>
                                    <div class="event-ledger compact-ledger" style="margin-top: 18px;">
                                        ${data.training.map((tr, idx) => {
                                            const isImgCert = tr.certificateUrl && /\.(jpe?g|png|webp)$/i.test(tr.certificateUrl);
                                            const certLabel = isImgCert ? dict.about.viewCertificateImg : dict.about.viewCertificate;
                                            return `
                                                <article class="event-row compact-event-row">
                                                    <div class="event-num">${String(idx + 1).padStart(2, "0")}</div>
                                                    <div>
                                                        <h3 class="t-subheading" style="font-size: clamp(1.15rem, 1.5vw, 1.38rem);">${esc(tr.title[lang])}</h3>
                                                        <span class="t-meta" style="display: block; margin-top: 4px;">${esc(tr.provider[lang])}</span>
                                                        <p class="t-support" style="margin-top: 6px;">${esc(tr.focus[lang])}</p>
                                                        ${tr.certificateUrl
                                                            ? `<div style="margin-top: 8px;"><button type="button" class="btn btn-primary btn-sm" data-open-pdf="${esc(tr.certificateUrl)}" data-pdf-title="${esc(tr.title[lang])}">${ui.ICONS.doc}<span>${esc(certLabel)}</span></button></div>`
                                                            : ""
                                                        }
                                                    </div>
                                                </article>
                                            `;
                                        }).join("")}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </section>

                <!-- ========================================================
                     PAGE 5: SKILLS & EDITORIAL PRACTICE
                     ======================================================== -->
                <section id="skills" class="editorial-page section-ivory" data-editorial-page="4">
                    ${renderPageWatermark("skills")}
                    <div class="editorial-page-scroller">
                    <div class="editorial-page-inner">
                        <div class="container">
                            <div class="section-header-rule" style="margin-bottom: 18px; padding-bottom: 14px;">
                                <div>
                                    <h2 class="t-section-heading">${esc(dict.about.skillsHeading)}</h2>
                                </div>
                            </div>

                            <div class="skills-grid-2">
                                ${data.skills.map((skill, idx) => `
                                    <article class="skill-card-ruled">
                                        <div class="skill-card-head">
                                            <span class="event-num">${String(idx + 1).padStart(2, "0")}</span>
                                            <div>
                                                <h3 class="t-subheading" style="font-size: clamp(1.1rem, 1.45vw, 1.32rem);">${esc(skill.category[lang])}</h3>
                                                <p class="t-support" style="margin-top: 2px; color: var(--ink-muted); font-size: 0.8rem;">
                                                    <strong style="color: var(--ink-primary); font-weight: 500;">${esc(dict.about.evidencePrefix)}</strong> ${esc(skill.evidence[lang])}
                                                </p>
                                            </div>
                                        </div>
                                        <p class="t-support" style="margin-top: 6px; font-size: 0.85rem;">${esc(skill.summary[lang])}</p>
                                        <p class="skills-inline-list">${esc(skill.items[lang].join(" · "))}</p>
                                    </article>
                                `).join("")}
                            </div>
                        </div>
                    </div>
                    </div>
                </section>

                <!-- ========================================================
                     PAGE 6: NEWSROOM & MEDIA PRODUCTION
                     ======================================================== -->
                <section id="work" class="editorial-page section-ivory-alt" data-editorial-page="5">
                    ${renderPageWatermark("work")}
                    <div class="editorial-page-scroller">
                    <div class="editorial-page-inner">
                        <div class="container">
                            <div class="section-header-rule" style="margin-bottom: 24px; padding-bottom: 16px;">
                                <div>
                                    <h2 class="t-page-title" style="font-size: clamp(2rem, 3.6vw, 3.25rem);">${esc(dict.work.newsroomHeading)}</h2>
                                </div>
                            </div>

                            <div class="newsroom-folio-grid">
                                ${data.experience.map(exp => {
                                    const pdfLinks = exp.links.filter(l => l.url.toLowerCase().endsWith(".pdf"));
                                    const webLinks = exp.links.filter(l => !l.url.toLowerCase().endsWith(".pdf"));
                                    return `
                                        <article class="newsroom-folio-item">
                                            <div class="newsroom-folio-title-row">
                                                <div>
                                                    <h3 class="t-section-heading" style="font-size: clamp(1.5rem, 2.2vw, 2.05rem); line-height: 1.15;">${esc(exp.title[lang])}</h3>
                                                    <p class="t-meta" style="margin-top: 5px;">${esc(exp.context[lang])}</p>
                                                </div>
                                            </div>

                                            <p class="t-body" style="margin-top: 14px; font-size: 0.96rem;">${esc(exp.summary[lang])}</p>

                                            <p class="newsroom-scope-line">${esc(exp.responsibilities[lang].join(" · "))}</p>

                                            ${exp.links.length ? `
                                                <div class="newsroom-actions-bar">
                                                    ${pdfLinks.map((link, pIdx) => `
                                                        <button type="button" class="btn ${pIdx === 0 ? "btn-primary" : "btn-secondary"} btn-sm" data-open-pdf="${esc(link.url)}" data-pdf-title="${esc(link.label[lang])}">
                                                            ${ui.ICONS.doc}
                                                            <span>${esc(link.label[lang])}</span>
                                                        </button>
                                                    `).join("")}
                                                    ${webLinks.map(link => `
                                                        <a href="${esc(link.url)}"${link.external ? ' target="_blank" rel="noopener noreferrer"' : ""} class="editorial-link newsroom-ext-link">
                                                            <span>${esc(link.label[lang])}</span>
                                                            ${link.external ? ui.ICONS.external : ui.ICONS.arrowRight}
                                                        </a>
                                                    `).join("")}
                                                </div>
                                            ` : ""}
                                        </article>
                                    `;
                                }).join("")}
                            </div>

                            <div class="events-strip-editorial">
                                <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 16px;">
                                    <h3 class="t-subheading" style="font-size: clamp(1.35rem, 1.8vw, 1.65rem);">${esc(dict.work.eventsHeading)}</h3>
                                    <p class="t-support">${esc(dict.work.eventsSub)}</p>
                                </div>
                                <div class="events-grid-3">
                                    ${data.events.map((ev, idx) => {
                                        const isPendingLoc = /pending verification|प्रतीक्षारत/i.test(ev.location.en + " " + ev.location[lang]);
                                        return `
                                            <article class="event-card-ruled">
                                                <div class="event-card-top">
                                                    <span class="event-num">${String(idx + 1).padStart(2, "0")}</span>
                                                    ${!isPendingLoc ? `<span class="t-meta" style="display: inline-flex; align-items: center; gap: 4px;">${ui.ICONS.mapPin}<span>${esc(ev.location[lang])}</span></span>` : ""}
                                                </div>
                                                <h4 class="t-subheading" style="font-size: 1.15rem; margin-top: 6px;">${esc(ev.title[lang])}</h4>
                                                <p class="t-support" style="margin-top: 6px; font-size: 0.87rem;">${esc(ev.description[lang])}</p>
                                            </article>
                                        `;
                                    }).join("")}
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </section>

                <!-- ========================================================
                     PAGE 7: CORRESPONDENCE & COLLABORATIONS
                     ======================================================== -->
                <section id="contact" class="editorial-page section-ivory" data-editorial-page="6">
                    ${renderPageWatermark("contact")}
                    <div class="editorial-page-scroller">
                    <div class="editorial-page-inner" style="justify-content: space-between; padding: 0;">
                        <div class="contact-spread-body">
                            <div class="container">
                                <div class="grid-12" style="align-items: start;">
                                    <div class="col-5">
                                        <h2 class="t-page-title">${esc(dict.contact.title)}</h2>
                                        <p class="t-body" style="margin-top: 12px;">${esc(dict.contact.summary)}</p>

                                        <div style="margin-top: 22px; padding-top: 16px; border-top: 1px solid var(--rule-strong);">
                                            <h3 class="t-subheading">${esc(dict.contact.collabHeading)}</h3>
                                            <ul class="clean-list" style="grid-template-columns: 1fr; margin-top: 10px; gap: 6px;">
                                                ${dict.contact.collabAreas.map(item => `<li>${esc(item)}</li>`).join("")}
                                            </ul>
                                        </div>
                                    </div>

                                    <div class="col-7">
                                        <h3 class="t-subheading" style="margin-bottom: 12px;">${esc(dict.contact.channelsHeading)}</h3>
                                        <div class="contact-ledger">
                                            <div class="contact-ledger-row">
                                                <div>
                                                    <span class="t-meta">${esc(dict.contact.emailLabel)}</span>
                                                </div>
                                                <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
                                                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.contact.email)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                                                        <span>${esc(dict.contact.emailAction)}</span>
                                                        ${ui.ICONS.external}
                                                    </a>
                                                    <button type="button" class="btn btn-subtle btn-sm" id="copy-email-btn">
                                                        ${ui.ICONS.copy}
                                                        <span>${esc(dict.ctas.copyEmail)}</span>
                                                    </button>
                                                </div>
                                            </div>

                                            <div class="contact-ledger-row">
                                                <div>
                                                    <span class="t-meta">${esc(dict.contact.linkedinLabel)}</span>
                                                </div>
                                                <a href="${esc(data.contact.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-sm">
                                                    <span>${esc(dict.contact.linkedinAction)}</span>
                                                    ${ui.ICONS.external}
                                                </a>
                                            </div>

                                            <div class="contact-ledger-row">
                                                <div>
                                                    <span class="t-meta">${esc(dict.contact.instagramLabel)}</span>
                                                </div>
                                                <a href="${esc(data.contact.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-sm">
                                                    <span>${esc(dict.contact.instagramAction)}</span>
                                                    ${ui.ICONS.external}
                                                </a>
                                            </div>

                                            ${data.contact.facebookUrl ? `
                                                <div class="contact-ledger-row">
                                                    <div>
                                                        <span class="t-meta">${esc(dict.contact.facebookLabel)}</span>
                                                    </div>
                                                    <a href="${esc(data.contact.facebookUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-sm">
                                                        <span>${esc(dict.contact.facebookAction)}</span>
                                                        ${ui.ICONS.external}
                                                    </a>
                                                </div>
                                            ` : ""}

                                            <div class="contact-ledger-row">
                                                <div>
                                                    <span class="t-meta">${esc(dict.contact.locationLabel)}</span>
                                                    <div style="margin-top: 4px; font-weight: 500;">${esc(data.profile.location[lang])}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        ${ui.getFooterMarkup(lang)}
                    </div>
                    </div>
                </section>
            </div>
        `;
    }

    function bindContactEvents() {
        const dict = window.I18N_CONTROLLER.t();
        document.getElementById("copy-email-btn")?.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(window.PORTFOLIO_DATA.contact.email);
                showToast(dict.ctas.copiedToast);
            } catch {
                showToast(window.PORTFOLIO_DATA.contact.email);
            }
        });
    }

    function renderAll() {
        const page = document.body.dataset.page || "home";
        const lang = window.I18N_CONTROLLER.getLanguage();

        window.PORTFOLIO_UI.renderHeader(PAGE_IDS[currentPageIndex], lang);
        window.PORTFOLIO_UI.renderFooter(lang);
        window.PORTFOLIO_UI.renderSharedModals(lang);

        const mainEl = document.getElementById("main-content");
        if (mainEl && page !== "editor") {
            document.body.classList.add("is-paged-experience");
            mainEl.innerHTML = buildPortfolioDocument(lang);

            document.getElementById("page-rail-prev")?.addEventListener("click", prevPage);
            document.getElementById("page-rail-next")?.addEventListener("click", nextPage);

            bindContactEvents();
            syncPageStates(false);
        } else {
            document.body.classList.remove("is-paged-experience");
        }

        bindHeaderInteractions();
        bindModalEvents();
    }

    document.addEventListener("DOMContentLoaded", () => {
        if ("serviceWorker" in navigator) {
            navigator.serviceWorker.getRegistrations()
                .then(regs => regs.forEach(reg => reg.unregister()))
                .catch(() => {});
        }
        if (location.hash) {
            const idx = PAGE_IDS.indexOf(location.hash.slice(1));
            if (idx !== -1) currentPageIndex = idx;
        }
        bindGlobalPagerEvents();
        renderAll();
    });

    document.addEventListener("portfolio:langchange", renderAll);
})();
