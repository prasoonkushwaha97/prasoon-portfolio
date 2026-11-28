/**
 * ==========================================================================
 * LOCAL CONTENT STUDIO (editor.html)
 * ==========================================================================
 * Allows Prasoon to update profile placeholders, skills, projects, events,
 * training certificates, and publications without exposing hardcoded secrets
 * in frontend code. Saves browser preview drafts and exports clean js/data.js.
 */

(() => {
    const COPY = {
        en: {
            eyebrow: "Portfolio Management",
            title: "Content Studio & Data Exporter",
            summary: "Edit verified placeholders, add publications, update your Resume PDF path or GitHub link, preview locally in this browser, or download an updated js/data.js file for permanent deployment.",
            draftNotice: "A local browser draft is currently active for preview. Export data.js and replace js/data.js in your repository to publish permanently.",
            securityNote: "No passwords or API secrets are stored in frontend code. This studio runs purely in your browser and exports static data.js.",
            savePreview: "Save Local Preview",
            exportDataJs: "Download Updated data.js",
            resetDefault: "Reset to Repository Defaults",
            savedToast: "Local preview saved. All portfolio pages now reflect your edits in this browser.",
            resetToast: "Local draft cleared. Reverted to js/data.js repository defaults.",
            sections: {
                identity: "Identity, Resume & Social Placeholders",
                skills: "Editable Skill Categories",
                events: "Event Coverage & Training Certificates",
                publications: "Publications & Writing Archive"
            },
            labels: {
                headlineEn: "Headline (English)",
                headlineHi: "Headline (Hindi)",
                resumePath: "Resume PDF Path / URL (e.g. assets/Prasoon_Kushwaha_CV.pdf)",
                githubUrl: "GitHub Profile URL",
                linkedinUrl: "LinkedIn Profile URL",
                email: "Professional Email",
                skillSummaryEn: "Summary (English)",
                skillSummaryHi: "Summary (Hindi)",
                skillItemsEn: "Competencies (English, one per line)",
                skillItemsHi: "Competencies (Hindi, one per line)",
                eventLocEn: "Location (English)",
                eventLocHi: "Location (Hindi)",
                eventPhoto: "Photograph Path / URL",
                eventReport: "Published Report URL",
                addPub: "Add Publication Entry",
                remove: "Remove",
                pubCategory: "Category",
                pubTitleEn: "Title (English)",
                pubTitleHi: "Title (Hindi)",
                pubDateEn: "Date (English)",
                pubDateHi: "Date (Hindi)",
                pubVenueEn: "Publication / Venue (English)",
                pubVenueHi: "Publication / Venue (Hindi)",
                pubSummaryEn: "Summary (English)",
                pubSummaryHi: "Summary (Hindi)",
                pubUrl: "Article / PDF URL"
            }
        },
        hi: {
            eyebrow: "पोर्टफोलियो प्रबंधन",
            title: "सामग्री संपादन स्टूडियो एवं डेटा निर्यात",
            summary: "यहाँ से आप अपने बायोडाटा PDF पथ, गिटहब लिंक, कौशल श्रेणियों, आयोजन विवरणों और नए प्रकाशनों को अपडेट कर सकते हैं, ब्राउज़र में पूर्वावलोकन सहेज सकते हैं या स्थायी प्रकाशन हेतु नया js/data.js डाउनलोड कर सकते हैं।",
            draftNotice: "वर्तमान में इस ब्राउज़र में स्थानीय ड्राफ्ट सक्रिय है। इसे स्थायी बनाने के लिए अपडेट किया गया data.js डाउनलोड करें और प्रोजेक्ट के js/data.js से बदलें।",
            securityNote: "सुरक्षा की दृष्टि से फ्रंटएंड कोड में कोई पासवर्ड या गुप्त कुंजी नहीं रखी गई है। यह संपादक केवल आपके ब्राउज़र में चलता है और स्टैटिक data.js निर्यात करता है।",
            savePreview: "स्थानीय पूर्वावलोकन सहेजें",
            exportDataJs: "अपडेटेड data.js डाउनलोड करें",
            resetDefault: "डिफ़ॉल्ट सामग्री पर रीसेट करें",
            savedToast: "स्थानीय पूर्वावलोकन सहेजा गया। इस ब्राउज़र में सभी पृष्ठों पर बदलाव दिखेंगे।",
            resetToast: "स्थानीय ड्राफ्ट हटा दिया गया। मूल js/data.js सामग्री पुनः लागू हो गई।",
            sections: {
                identity: "परिचय, बायोडाटा एवं सोशल लिंक",
                skills: "संपादन योग्य कौशल श्रेणियाँ",
                events: "आयोजन कवरेज एवं प्रमाणपत्र लिंक",
                publications: "प्रकाशन एवं लेखन जोड़ें"
            },
            labels: {
                headlineEn: "शीर्षक पंक्ति (अंग्रेज़ी)",
                headlineHi: "शीर्षक पंक्ति (हिंदी)",
                resumePath: "बायोडाटा PDF पथ या लिंक (उदा. assets/Prasoon_Kushwaha_CV.pdf)",
                githubUrl: "गिटहब प्रोफ़ाइल लिंक",
                linkedinUrl: "लिंक्डइन प्रोफ़ाइल लिंक",
                email: "व्यावसायिक ईमेल",
                skillSummaryEn: "संक्षिप्त विवरण (अंग्रेज़ी)",
                skillSummaryHi: "संक्षिप्त विवरण (हिंदी)",
                skillItemsEn: "कौशल बिंदु (अंग्रेज़ी, प्रति पंक्ति एक)",
                skillItemsHi: "कौशल बिंदु (हिंदी, प्रति पंक्ति एक)",
                eventLocEn: "स्थान (अंग्रेज़ी)",
                eventLocHi: "स्थान (हिंदी)",
                eventPhoto: "चित्र पथ या लिंक",
                eventReport: "रिपोर्ट लिंक",
                addPub: "नया प्रकाशन जोड़ें",
                remove: "हटाएँ",
                pubCategory: "श्रेणी",
                pubTitleEn: "शीर्षक (अंग्रेज़ी)",
                pubTitleHi: "शीर्षक (हिंदी)",
                pubDateEn: "दिनांक (अंग्रेज़ी)",
                pubDateHi: "दिनांक (हिंदी)",
                pubVenueEn: "प्रकाशन मंच (अंग्रेज़ी)",
                pubVenueHi: "प्रकाशन मंच (हिंदी)",
                pubSummaryEn: "सारांश (अंग्रेज़ी)",
                pubSummaryHi: "सारांश (हिंदी)",
                pubUrl: "लेख / PDF लिंक"
            }
        }
    };

    let workingData = null;

    function cloneData() {
        return JSON.parse(JSON.stringify(window.PORTFOLIO_DATA));
    }

    function showToast(msg) {
        const toast = document.getElementById("toast-banner");
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add("is-visible");
        setTimeout(() => toast.classList.remove("is-visible"), 3000);
    }

    function collectFormIntoWorkingData() {
        const g = id => document.getElementById(id)?.value.trim() || "";
        workingData.profile.headline.en = g("ed-headline-en") || workingData.profile.headline.en;
        workingData.profile.headline.hi = g("ed-headline-hi") || workingData.profile.headline.hi;
        workingData.profile.resumePdfUrl = g("ed-resume-url") || null;
        workingData.contact.githubUrl = g("ed-github-url") || null;
        workingData.contact.linkedinUrl = g("ed-linkedin-url") || workingData.contact.linkedinUrl;
        workingData.contact.email = g("ed-email") || workingData.contact.email;

        workingData.skills.forEach((skill, idx) => {
            const sumEn = g(`ed-skill-sum-en-${idx}`);
            const sumHi = g(`ed-skill-sum-hi-${idx}`);
            const itemsEn = g(`ed-skill-items-en-${idx}`);
            const itemsHi = g(`ed-skill-items-hi-${idx}`);
            if (sumEn) skill.summary.en = sumEn;
            if (sumHi) skill.summary.hi = sumHi;
            skill.items.en = itemsEn ? itemsEn.split("\n").map(s => s.trim()).filter(Boolean) : [];
            skill.items.hi = itemsHi ? itemsHi.split("\n").map(s => s.trim()).filter(Boolean) : [];
        });

        workingData.events.forEach((ev, idx) => {
            const locEn = g(`ed-ev-loc-en-${idx}`);
            const locHi = g(`ed-ev-loc-hi-${idx}`);
            if (locEn) ev.location.en = locEn;
            if (locHi) ev.location.hi = locHi;
            ev.photo = g(`ed-ev-photo-${idx}`) || null;
            ev.reportUrl = g(`ed-ev-report-${idx}`) || null;
        });

        const pubRows = document.querySelectorAll("[data-pub-row]");
        workingData.publications = Array.from(pubRows).map((row, idx) => ({
            id: `pub-${idx + 1}`,
            category: row.querySelector(".ed-pub-cat")?.value || "articles",
            title: {
                en: row.querySelector(".ed-pub-title-en")?.value.trim() || "",
                hi: row.querySelector(".ed-pub-title-hi")?.value.trim() || ""
            },
            date: {
                en: row.querySelector(".ed-pub-date-en")?.value.trim() || "",
                hi: row.querySelector(".ed-pub-date-hi")?.value.trim() || ""
            },
            venue: {
                en: row.querySelector(".ed-pub-venue-en")?.value.trim() || "",
                hi: row.querySelector(".ed-pub-venue-hi")?.value.trim() || ""
            },
            summary: {
                en: row.querySelector(".ed-pub-summary-en")?.value.trim() || "",
                hi: row.querySelector(".ed-pub-summary-hi")?.value.trim() || ""
            },
            url: row.querySelector(".ed-pub-url")?.value.trim() || null
        })).filter(p => p.title.en || p.title.hi);
    }

    function exportDataJsFile() {
        collectFormIntoWorkingData();
        const serialized = JSON.stringify(workingData, null, 4);
        const content = `/**\n * Updated via Prasoon Kushwaha Content Studio\n */\nwindow.PORTFOLIO_DATA = ${serialized};\n\n(function applyLocalDraftIfPresent() {\n    try {\n        const raw = localStorage.getItem("portfolio_custom_data");\n        if (!raw) return;\n        const parsed = JSON.parse(raw);\n        if (parsed && typeof parsed === "object" && parsed.profile && parsed.skills) {\n            window.PORTFOLIO_DATA = parsed;\n            window.PORTFOLIO_DRAFT_ACTIVE = true;\n        }\n    } catch (err) {}\n})();\n`;
        const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "data.js";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }

    function renderEditor() {
        const root = document.getElementById("editor-root");
        if (!root) return;
        const lang = window.I18N_CONTROLLER.getLanguage();
        const c = COPY[lang];
        const dict = window.PORTFOLIO_I18N[lang];
        const esc = window.PORTFOLIO_UI.escapeHtml;
        if (!workingData) workingData = cloneData();

        root.innerHTML = `
            <section class="page-hero">
                <div class="container">
                    <span class="eyebrow">${esc(c.eyebrow)}</span>
                    <h1 class="page-title">${esc(c.title)}</h1>
                    <p class="page-summary">${esc(c.summary)}</p>
                    <div style="margin-top: 1.5rem; display: flex; flex-wrap: wrap; gap: 0.75rem;">
                        <a href="index.html" class="btn btn-subtle">${esc(dict.nav.home)}</a>
                        <button type="button" class="btn btn-primary" id="ed-save-btn">${esc(c.savePreview)}</button>
                        <button type="button" class="btn btn-secondary" id="ed-export-btn">${esc(c.exportDataJs)}</button>
                        <button type="button" class="btn btn-subtle" id="ed-reset-btn">${esc(c.resetDefault)}</button>
                    </div>
                    <p style="margin-top: 0.9rem; font-size: 0.85rem; color: var(--ink-muted);">${esc(c.securityNote)}</p>
                </div>
            </section>

            <section class="section">
                <div class="container" style="display: flex; flex-direction: column; gap: 2rem;">
                    ${window.PORTFOLIO_DRAFT_ACTIVE ? `<div class="placeholder-box">${esc(c.draftNotice)}</div>` : ""}

                    <div class="editorial-card">
                        <h2 class="card-heading">${esc(c.sections.identity)}</h2>
                        <div class="form-grid-2" style="margin-top: 1rem;">
                            <div class="field-group">
                                <label class="field-label" for="ed-headline-en">${esc(c.labels.headlineEn)}</label>
                                <input id="ed-headline-en" class="field-control" value="${esc(workingData.profile.headline.en)}">
                            </div>
                            <div class="field-group">
                                <label class="field-label" for="ed-headline-hi">${esc(c.labels.headlineHi)}</label>
                                <input id="ed-headline-hi" class="field-control" value="${esc(workingData.profile.headline.hi)}">
                            </div>
                            <div class="field-group">
                                <label class="field-label" for="ed-resume-url">${esc(c.labels.resumePath)}</label>
                                <input id="ed-resume-url" class="field-control" value="${esc(workingData.profile.resumePdfUrl || "")}">
                            </div>
                            <div class="field-group">
                                <label class="field-label" for="ed-github-url">${esc(c.labels.githubUrl)}</label>
                                <input id="ed-github-url" class="field-control" value="${esc(workingData.contact.githubUrl || "")}">
                            </div>
                            <div class="field-group">
                                <label class="field-label" for="ed-linkedin-url">${esc(c.labels.linkedinUrl)}</label>
                                <input id="ed-linkedin-url" class="field-control" value="${esc(workingData.contact.linkedinUrl)}">
                            </div>
                            <div class="field-group">
                                <label class="field-label" for="ed-email">${esc(c.labels.email)}</label>
                                <input id="ed-email" class="field-control" value="${esc(workingData.contact.email)}">
                            </div>
                        </div>
                    </div>

                    <div class="editorial-card">
                        <h2 class="card-heading">${esc(c.sections.skills)}</h2>
                        <div style="display: flex; flex-direction: column; gap: 1.25rem; margin-top: 1rem;">
                            ${workingData.skills.map((skill, idx) => `
                                <div style="border-top: 1px solid var(--rule-hairline); padding-top: 1rem;">
                                    <h3 style="font-size: 1.12rem; margin-bottom: 0.75rem;">${esc(skill.category[lang])}</h3>
                                    <div class="form-grid-2">
                                        <div class="field-group">
                                            <label class="field-label" for="ed-skill-sum-en-${idx}">${esc(c.labels.skillSummaryEn)}</label>
                                            <textarea id="ed-skill-sum-en-${idx}" rows="2" class="field-control">${esc(skill.summary.en)}</textarea>
                                        </div>
                                        <div class="field-group">
                                            <label class="field-label" for="ed-skill-sum-hi-${idx}">${esc(c.labels.skillSummaryHi)}</label>
                                            <textarea id="ed-skill-sum-hi-${idx}" rows="2" class="field-control">${esc(skill.summary.hi)}</textarea>
                                        </div>
                                        <div class="field-group">
                                            <label class="field-label" for="ed-skill-items-en-${idx}">${esc(c.labels.skillItemsEn)}</label>
                                            <textarea id="ed-skill-items-en-${idx}" rows="4" class="field-control">${esc(skill.items.en.join("\n"))}</textarea>
                                        </div>
                                        <div class="field-group">
                                            <label class="field-label" for="ed-skill-items-hi-${idx}">${esc(c.labels.skillItemsHi)}</label>
                                            <textarea id="ed-skill-items-hi-${idx}" rows="4" class="field-control">${esc(skill.items.hi.join("\n"))}</textarea>
                                        </div>
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    </div>

                    <div class="editorial-card">
                        <h2 class="card-heading">${esc(c.sections.events)}</h2>
                        <div style="display: flex; flex-direction: column; gap: 1.25rem; margin-top: 1rem;">
                            ${workingData.events.map((ev, idx) => `
                                <div style="border-top: 1px solid var(--rule-hairline); padding-top: 1rem;">
                                    <h3 style="font-size: 1.12rem; margin-bottom: 0.75rem;">${esc(ev.title[lang])}</h3>
                                    <div class="form-grid-2">
                                        <div class="field-group">
                                            <label class="field-label" for="ed-ev-loc-en-${idx}">${esc(c.labels.eventLocEn)}</label>
                                            <input id="ed-ev-loc-en-${idx}" class="field-control" value="${esc(ev.location.en)}">
                                        </div>
                                        <div class="field-group">
                                            <label class="field-label" for="ed-ev-loc-hi-${idx}">${esc(c.labels.eventLocHi)}</label>
                                            <input id="ed-ev-loc-hi-${idx}" class="field-control" value="${esc(ev.location.hi)}">
                                        </div>
                                        <div class="field-group">
                                            <label class="field-label" for="ed-ev-photo-${idx}">${esc(c.labels.eventPhoto)}</label>
                                            <input id="ed-ev-photo-${idx}" class="field-control" value="${esc(ev.photo || "")}">
                                        </div>
                                        <div class="field-group">
                                            <label class="field-label" for="ed-ev-report-${idx}">${esc(c.labels.eventReport)}</label>
                                            <input id="ed-ev-report-${idx}" class="field-control" value="${esc(ev.reportUrl || "")}">
                                        </div>
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    </div>

                    <div class="editorial-card">
                        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1rem;">
                            <h2 class="card-heading" style="margin: 0;">${esc(c.sections.publications)}</h2>
                            <button type="button" class="btn btn-secondary btn-sm" id="ed-add-pub-btn">${esc(c.labels.addPub)}</button>
                        </div>
                        <div id="ed-pub-list" style="display: flex; flex-direction: column; gap: 1.25rem; margin-top: 1.25rem;">
                            ${workingData.publications.map(pub => renderPubRow(pub, c, dict, esc)).join("")}
                        </div>
                    </div>
                </div>
            </section>
        `;

        document.getElementById("ed-save-btn")?.addEventListener("click", () => {
            collectFormIntoWorkingData();
            localStorage.setItem("portfolio_custom_data_v2", JSON.stringify(workingData));
            window.PORTFOLIO_DATA = cloneDataFrom(workingData);
            window.PORTFOLIO_DRAFT_ACTIVE = true;
            showToast(c.savedToast);
        });

        document.getElementById("ed-export-btn")?.addEventListener("click", exportDataJsFile);

        document.getElementById("ed-reset-btn")?.addEventListener("click", () => {
            localStorage.removeItem("portfolio_custom_data_v2");
            window.PORTFOLIO_DRAFT_ACTIVE = false;
            showToast(c.resetToast);
            setTimeout(() => window.location.reload(), 600);
        });

        document.getElementById("ed-add-pub-btn")?.addEventListener("click", () => {
            collectFormIntoWorkingData();
            workingData.publications.push({
                id: `pub-${Date.now()}`,
                category: "articles",
                title: { en: "", hi: "" },
                date: { en: "", hi: "" },
                venue: { en: "", hi: "" },
                summary: { en: "", hi: "" },
                url: ""
            });
            renderEditor();
        });

        document.querySelectorAll("[data-remove-pub]").forEach(btn => {
            btn.addEventListener("click", () => {
                btn.closest("[data-pub-row]")?.remove();
            });
        });
    }

    function cloneDataFrom(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function renderPubRow(pub, c, dict, esc) {
        const cats = ["articles", "reports", "research", "opinion", "editorial"];
        return `
            <div data-pub-row style="border: 1px solid var(--rule-hairline); padding: 1rem; background: var(--bg-paper);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                    <select class="field-control ed-pub-cat" style="max-width: 240px;">
                        ${cats.map(k => `<option value="${k}"${pub.category === k ? " selected" : ""}>${esc(dict.publications.tabs[k])}</option>`).join("")}
                    </select>
                    <button type="button" class="btn btn-subtle btn-sm" data-remove-pub>${esc(c.labels.remove)}</button>
                </div>
                <div class="form-grid-2">
                    <div class="field-group">
                        <label class="field-label">${esc(c.labels.pubTitleEn)}</label>
                        <input class="field-control ed-pub-title-en" value="${esc(pub.title?.en || "")}">
                    </div>
                    <div class="field-group">
                        <label class="field-label">${esc(c.labels.pubTitleHi)}</label>
                        <input class="field-control ed-pub-title-hi" value="${esc(pub.title?.hi || "")}">
                    </div>
                    <div class="field-group">
                        <label class="field-label">${esc(c.labels.pubDateEn)}</label>
                        <input class="field-control ed-pub-date-en" value="${esc(pub.date?.en || "")}">
                    </div>
                    <div class="field-group">
                        <label class="field-label">${esc(c.labels.pubDateHi)}</label>
                        <input class="field-control ed-pub-date-hi" value="${esc(pub.date?.hi || "")}">
                    </div>
                    <div class="field-group">
                        <label class="field-label">${esc(c.labels.pubVenueEn)}</label>
                        <input class="field-control ed-pub-venue-en" value="${esc(pub.venue?.en || "")}">
                    </div>
                    <div class="field-group">
                        <label class="field-label">${esc(c.labels.pubVenueHi)}</label>
                        <input class="field-control ed-pub-venue-hi" value="${esc(pub.venue?.hi || "")}">
                    </div>
                    <div class="field-group">
                        <label class="field-label">${esc(c.labels.pubSummaryEn)}</label>
                        <textarea rows="2" class="field-control ed-pub-summary-en">${esc(pub.summary?.en || "")}</textarea>
                    </div>
                    <div class="field-group">
                        <label class="field-label">${esc(c.labels.pubSummaryHi)}</label>
                        <textarea rows="2" class="field-control ed-pub-summary-hi">${esc(pub.summary?.hi || "")}</textarea>
                    </div>
                </div>
                <div class="field-group" style="margin-top: 0.75rem;">
                    <label class="field-label">${esc(c.labels.pubUrl)}</label>
                    <input class="field-control ed-pub-url" value="${esc(pub.url || "")}">
                </div>
            </div>
        `;
    }

    document.addEventListener("DOMContentLoaded", renderEditor);
    document.addEventListener("portfolio:langchange", renderEditor);
})();
