document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    // Subtle Scroll Progress Hairline
    const scrollProgress = document.getElementById('scrollProgress');
    function updateScrollProgress() {
        if (!scrollProgress) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        scrollProgress.style.width = `${pct.toFixed(1)}%`;
    }
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            const isHidden = mobileNav.hasAttribute('hidden');
            if (isHidden) {
                mobileNav.removeAttribute('hidden');
                menuToggle.setAttribute('aria-expanded', 'true');
            } else {
                mobileNav.setAttribute('hidden', '');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });

        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.setAttribute('hidden', '');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Warm Light (default) / Dark Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    function syncThemeUI() {
        const isDark = html.getAttribute('data-theme') === 'dark';
        if (themeToggle) {
            themeToggle.textContent = isDark ? 'Light' : 'Dark';
            themeToggle.setAttribute('aria-pressed', String(isDark));
        }
    }

    const savedTheme = localStorage.getItem('portfolio_theme');
    if (savedTheme === 'dark') {
        html.setAttribute('data-theme', 'dark');
    } else {
        html.setAttribute('data-theme', 'light');
    }
    syncThemeUI();

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = html.getAttribute('data-theme') === 'dark';
            const nextTheme = isDark ? 'light' : 'dark';
            html.setAttribute('data-theme', nextTheme);
            localStorage.setItem('portfolio_theme', nextTheme);
            syncThemeUI();
        });
    }

    // Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    let activeFilter = 'all';

    function applyFilter(filterValue) {
        activeFilter = filterValue;
        document.querySelectorAll('.work-item').forEach(item => {
            const tags = item.getAttribute('data-tags') || '';
            if (filterValue === 'all' || tags.split(/\s+/).includes(filterValue)) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            applyFilter(btn.getAttribute('data-filter') || 'all');
        });
    });

    // Preview Lightbox
    const lightbox = document.getElementById('mediaLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    let lastLightboxTrigger = null;

    function openLightbox(src, alt, caption, triggerEl) {
        if (!lightbox || !lightboxImg) return;
        lastLightboxTrigger = triggerEl || document.activeElement;
        lightboxImg.src = src;
        lightboxImg.alt = alt || '';
        if (lightboxCaption) lightboxCaption.textContent = caption || '';
        lightbox.removeAttribute('hidden');
        document.body.style.overflow = 'hidden';
        const closeBtn = document.getElementById('lightboxCloseBtn');
        if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
        if (!lightbox || lightbox.hasAttribute('hidden')) return;
        lightbox.setAttribute('hidden', '');
        if (lightboxImg) lightboxImg.src = '';
        document.body.style.overflow = '';
        if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
            lastLightboxTrigger.focus();
        }
    }

    if (lightbox) {
        lightbox.querySelectorAll('[data-lightbox-close]').forEach(el => {
            el.addEventListener('click', closeLightbox);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !lightbox.hasAttribute('hidden')) {
                closeLightbox();
            }
        });
    }

    function bindMediaLightboxes(scopeEl) {
        (scopeEl || document).querySelectorAll('.work-media-btn').forEach(btn => {
            if (btn.dataset.lightboxBound) return;
            btn.dataset.lightboxBound = 'true';
            btn.addEventListener('click', () => {
                const img = btn.querySelector('img');
                const src = img?.getAttribute('src') || btn.getAttribute('data-lightbox-src');
                const alt = img?.getAttribute('alt') || '';
                const caption = btn.getAttribute('data-lightbox-caption') || '';
                if (src) openLightbox(src, alt, caption, btn);
            });
        });
    }
    bindMediaLightboxes(document);

    // One-click Email Copy
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.getAttribute('data-email') || 'aryangoyat2004@gmail.com';
            try {
                await navigator.clipboard.writeText(email);
                copyEmailBtn.textContent = currentLang === 'de' ? 'Kopiert' : 'Copied!';
            } catch {
                copyEmailBtn.textContent = email;
            }
            setTimeout(() => {
                copyEmailBtn.textContent = translations[currentLang].copy_btn || 'Copy';
            }, 2200);
        });
    }

    // EN / DE Translations
    const langToggle = document.getElementById('langToggle');

    const translations = {
        en: {
            nav_work: "Selected Work",
            nav_stack: "Stack & Tools",
            nav_edu: "Education",
            nav_contact: "Get in touch",
            hero_location: "Delhi NCR, India · B.Tech CSE @ SRMIST",
            hero_title: "I’m Aryan — a frontend & full-stack developer building thoughtful web tools.",
            hero_desc: "I focus on fast, maintainable interfaces in React and Tailwind CSS, backed by PostgreSQL, Supabase, and FastAPI. Currently building interactive data apps and open to software engineering and frontend roles.",
            btn_work: "View selected work",
            link_resume: "Resume ↗",
            link_resume_plain: "View & Print CV ↗",
            filter_all: "All",
            arch_toggle: "Architecture & engineering notes",
            zoom_hint: "Click to expand",
            copy_btn: "Copy",
            proj_synapse_html: "Multi-tenant Kanban board for teams to organize tasks across five columns with live database sync via Supabase Realtime. Supports drag-and-drop, touch drag, keyboard navigation, invite links (<code>?join=</code>), role permissions (admin, manager, employee), checklists, comments, trash recovery, and CSV/JSON timeline exports.",
            proj_shipoptima_html: "Decision-support freight workbench calibrated for Indian corridors departing the Delhi NCR hub. Models upfront freight fees vs. hourly SLA breach penalties on an interactive 36-state/UT India map (<code>d3-geo</code> + TopoJSON), with a penalty breakeven curve, OSRM road routing, IATA volumetric billing, and 10 Vitest unit tests in CI.",
            proj_traffic_html: "Installable predictive traffic telemetry PWA hosted on GitHub Pages calling a containerized FastAPI + Scikit-Learn API on Hugging Face Spaces. Features live Open-Meteo weather auto-fill, a 5-waypoint Leaflet Route Risk Analyzer, 24-hour risk curve, 7×24 weekly heatmap, and a tabbed Model Card with calibration and <code>/explain</code> support.",
            sec_activity: "Recent GitHub Activity",
            sec_feed: "Commits & Contributions",
            sec_more_repos: "Repository & Sync Status",
            browse_repos: "Browse all repositories on GitHub ↗",
            sec_languages: "Spoken Languages",
            contact_note: "If you’re hiring for a frontend or full-stack role, or want to chat about a project, send a note here or reach out directly.",
            form_name: "Name",
            form_email: "Email",
            form_message: "Message",
            form_send: "Send message"
        },
        de: {
            nav_work: "Ausgewählte Projekte",
            nav_stack: "Stack & Tools",
            nav_edu: "Ausbildung",
            nav_contact: "Kontakt",
            hero_location: "Delhi NCR, Indien · B.Tech CSE @ SRMIST",
            hero_title: "Ich bin Aryan — Frontend- & Full-Stack-Entwickler für klare, schnelle Web-Tools.",
            hero_desc: "Mein Fokus liegt auf wartbaren Interfaces mit React und Tailwind CSS, kombiniert mit PostgreSQL, Supabase und FastAPI. Derzeit offen für Software-Engineering- und Frontend-Rollen.",
            btn_work: "Projekte ansehen",
            link_resume: "Lebenslauf ↗",
            link_resume_plain: "Lebenslauf / Drucken ↗",
            filter_all: "Alle",
            arch_toggle: "Architektur & technische Details",
            zoom_hint: "Vergrößern",
            copy_btn: "Kopieren",
            proj_synapse_html: "Mandantenfähiges Kanban-Board für Teams mit fünf Spalten und Live-Synchronisierung über Supabase Realtime. Unterstützt Drag-and-Drop, Touch, Tastaturnavigation, Einladungslinks (<code>?join=</code>), Rollenrechte, Checklisten, Kommentare, Papierkorb-Wiederherstellung und CSV/JSON-Export.",
            proj_shipoptima_html: "Logistik-Entscheidungstool für indische Korridore ab Delhi NCR. Vergleicht Frachtkosten und erwartete SLA-Verzugsstrafen auf einer interaktiven 36-Staaten-Karte (<code>d3-geo</code> + TopoJSON) inklusive Break-Even-Kurve, OSRM-Routing, IATA-Volumengewicht und 10 Vitest-Tests.",
            proj_traffic_html: "Installierbare Traffic-Risk-PWA auf GitHub Pages mit containerisierter FastAPI- & Scikit-Learn-API auf Hugging Face Spaces. Bietet Live-Wetter über Open-Meteo, einen 5-Wegpunkte-Leaflet-Routen-Analyzer, 24h-Risikokurve, 7×24-Wochen-Heatmap und eine Model Card mit Kalibrierung.",
            sec_activity: "Aktuelle GitHub-Aktivität",
            sec_feed: "Commits & Beiträge",
            sec_more_repos: "Repository- & Sync-Status",
            browse_repos: "Alle Repositories auf GitHub ansehen ↗",
            sec_languages: "Sprachen",
            contact_note: "Wenn Sie für eine Frontend- oder Full-Stack-Position suchen oder über ein Projekt sprechen möchten, schreiben Sie mir gern hier oder direkt per E-Mail.",
            form_name: "Name",
            form_email: "E-Mail",
            form_message: "Nachricht",
            form_send: "Nachricht senden"
        }
    };

    let currentLang = localStorage.getItem('lang') || 'en';
    if (!translations[currentLang]) currentLang = 'en';

    let loadedProfile = null;
    let latestSyncPayload = null;
    let latestSyncMode = 'actions';
    let latestFeaturedSet = new Set(['Kanban-Project', 'ship-optima', 'Traffic-Risk-AI']);

    // Helpers
    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatShortDate(iso) {
        if (!iso) return '';
        const date = new Date(iso);
        if (Number.isNaN(date.getTime())) return '';
        return date.toLocaleDateString(currentLang === 'de' ? 'de-DE' : 'en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    }

    function formatCompactDate(iso) {
        if (!iso) return '';
        const date = new Date(iso);
        if (Number.isNaN(date.getTime())) return '';
        return date.toLocaleDateString(currentLang === 'de' ? 'de-DE' : 'en-US', {
            month: 'short',
            day: 'numeric'
        });
    }

    function localizeEventSummary(summary) {
        if (currentLang !== 'de' || !summary) return summary;
        const pushMatch = summary.match(/^Pushed (\d+) commit(s?)(.*)$/i);
        if (pushMatch) {
            const n = Number(pushMatch[1]);
            const tail = pushMatch[3] || '';
            return `${n} Commit${n === 1 ? '' : 's'} gepusht${tail}`;
        }
        if (summary === 'Starred repository') return 'Repository mit Stern markiert';
        if (summary === 'Forked repository') return 'Repository geforkt';
        if (summary.startsWith('Created ')) return summary.replace('Created ', 'Erstellt: ');
        return summary;
    }

    function renderFeaturedProjects(profile) {
        if (!profile || !Array.isArray(profile.featuredProjects) || profile.featuredProjects.length === 0) return;
        const workList = document.getElementById('workList');
        if (!workList) return;

        const openStates = new Map();
        workList.querySelectorAll('.work-item').forEach(el => {
            const repo = el.getAttribute('data-repo');
            const details = el.querySelector('.work-arch');
            if (repo && details) openStates.set(repo, details.hasAttribute('open'));
        });

        const summaryKeyMap = {
            'Kanban-Project': 'proj_synapse',
            'ship-optima': 'proj_shipoptima',
            'Traffic-Risk-AI': 'proj_traffic'
        };

        workList.innerHTML = profile.featuredProjects.map((proj, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const tags = Array.isArray(proj.tags) ? proj.tags.join(' ') : 'react';
            const title = typeof proj.title === 'object'
                ? (proj.title[currentLang] || proj.title.en)
                : (proj.title || '');
            const liveLabel = typeof proj.liveLabel === 'object'
                ? (proj.liveLabel[currentLang] || proj.liveLabel.en)
                : (proj.liveLabel || 'Live demo');
            const i18nKey = summaryKeyMap[proj.repo] || '';
            const summaryAttr = i18nKey ? ` data-i18n="${i18nKey}"` : '';
            const summaryHtml = (proj.summary && (proj.summary[currentLang] || proj.summary.en)) || '';
            const caption = proj.caption
                ? (proj.caption[currentLang] || proj.caption.en || '')
                : '';
            const highlights = proj.highlights
                ? (proj.highlights[currentLang] || proj.highlights.en || [])
                : [];
            const archItems = proj.architecture
                ? (proj.architecture[currentLang] || proj.architecture.en || [])
                : [];
            const fallbackAttr = proj.fallbackGif
                ? ` data-fallback="${escapeHtml(proj.fallbackGif)}"`
                : '';
            const isOpen = openStates.get(proj.repo) ? ' open' : '';

            return `
        <article class="work-item${idx === 0 ? ' work-featured' : ''}" data-tags="${escapeHtml(tags)}" data-repo="${escapeHtml(proj.repo)}">
          <div class="work-meta">
            <span class="work-num">${num}</span>
            <span class="work-stack">${escapeHtml(proj.stack)}</span>
            <span class="work-updated" data-repo-updated="${escapeHtml(proj.repo)}"></span>
          </div>
          <div class="work-body">
            <div class="work-title-row">
              <h3>${escapeHtml(title)}</h3>
              <div class="work-links">
                ${proj.liveUrl ? `<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener">${escapeHtml(liveLabel)} ↗</a>` : ''}
                ${proj.repoUrl ? `<a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener">Source ↗</a>` : ''}
              </div>
            </div>
            <p class="work-summary"${summaryAttr}>${summaryHtml}</p>
            ${highlights.length > 0 ? `<ul class="work-highlights">${highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}</ul>` : ''}
            ${archItems.length > 0 ? `
            <details class="work-arch"${isOpen}>
              <summary data-i18n="arch_toggle">${escapeHtml(translations[currentLang].arch_toggle)}</summary>
              <ul>${archItems.map(line => `<li>${escapeHtml(line)}</li>`).join('')}</ul>
            </details>` : ''}
            ${proj.demoGif ? `
            <figure class="work-media">
              <button class="work-media-btn" type="button" data-lightbox-src="${escapeHtml(proj.demoGif)}" data-lightbox-caption="${escapeHtml(caption)}" aria-label="Expand preview: ${escapeHtml(title)}">
                <img src="${escapeHtml(proj.demoGif)}"${fallbackAttr} alt="${escapeHtml(proj.demoAlt || title)}" loading="lazy" />
              </button>
              ${caption ? `
              <figcaption class="work-media-caption">
                <span>${escapeHtml(caption)}</span>
                <span class="work-zoom-hint">${escapeHtml(translations[currentLang].zoom_hint)}</span>
              </figcaption>` : ''}
            </figure>` : ''}
          </div>
        </article>`;
        }).join('');

        workList.querySelectorAll('img[data-fallback]').forEach(img => {
            img.addEventListener('error', () => {
                const fb = img.getAttribute('data-fallback');
                if (fb && img.getAttribute('src') !== fb) {
                    img.setAttribute('src', fb);
                }
            }, { once: true });
        });

        bindMediaLightboxes(workList);
        applyFilter(activeFilter);
    }

    function updateLanguage(lang) {
        html.setAttribute('lang', lang);
        if (langToggle) langToggle.textContent = lang === 'en' ? 'DE' : 'EN';
        if (copyEmailBtn) copyEmailBtn.textContent = translations[lang].copy_btn || 'Copy';

        if (loadedProfile) {
            renderFeaturedProjects(loadedProfile);
        }

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key === 'proj_synapse' && translations[lang].proj_synapse_html) {
                el.innerHTML = translations[lang].proj_synapse_html;
            } else if (key === 'proj_shipoptima' && translations[lang].proj_shipoptima_html) {
                el.innerHTML = translations[lang].proj_shipoptima_html;
            } else if (key === 'proj_traffic' && translations[lang].proj_traffic_html) {
                el.innerHTML = translations[lang].proj_traffic_html;
            } else if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        document.querySelectorAll('.work-zoom-hint').forEach(el => {
            el.textContent = translations[lang].zoom_hint;
        });

        if (latestSyncPayload) {
            renderGitHubData(latestSyncPayload, latestFeaturedSet, latestSyncMode);
        }
    }

    updateLanguage(currentLang);

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'de' : 'en';
            localStorage.setItem('lang', currentLang);
            updateLanguage(currentLang);
        });
    }

    const EXCLUDED_ACTIVITY_OWNERS = new Set(['anikaag100']);

    function isExcludedRepoFullName(fullName) {
        if (!fullName) return false;
        const [owner] = String(fullName).toLowerCase().split('/');
        return EXCLUDED_ACTIVITY_OWNERS.has(owner);
    }

    function summarizeGitHubEvent(ev) {
        if (!ev || !ev.repo || isExcludedRepoFullName(ev.repo.name)) return null;
        const repoName = ev.repo.name;
        const shortRepo = repoName.startsWith('aryan740/')
            ? repoName.replace('aryan740/', '')
            : repoName;
        let action = ev.type ? ev.type.replace('Event', '') : 'Updated';
        let kind = 'other';

        if (ev.type === 'PushEvent') {
            kind = 'push';
            const count = ev.payload?.size ?? ev.payload?.commits?.length ?? 1;
            action = count === 1 ? 'Pushed 1 commit' : `Pushed ${count} commits`;
        } else if (ev.type === 'CreateEvent') {
            kind = 'create';
            action = `Created ${ev.payload?.ref_type || 'repository'}`;
        } else if (ev.type === 'PullRequestEvent') {
            kind = 'pr';
            const act = ev.payload?.action || 'updated';
            action = `${act.charAt(0).toUpperCase() + act.slice(1)} pull request`;
        } else if (ev.type === 'WatchEvent') {
            kind = 'watch';
            action = 'Starred repository';
        } else if (ev.type === 'ForkEvent') {
            kind = 'fork';
            action = 'Forked repository';
        }

        return {
            repo: repoName,
            shortRepo,
            url: `https://github.com/${repoName}`,
            date: ev.created_at,
            kind,
            summary: action
        };
    }

    // Hydrate Profile Data (from data/profile.json)
    async function loadProfileManifest() {
        try {
            const res = await fetch('data/profile.json', { cache: 'no-cache' });
            if (!res.ok) return null;
            const profile = await res.json();
            loadedProfile = profile;

            if (profile.location) {
                translations.en.hero_location = profile.location.en || translations.en.hero_location;
                translations.de.hero_location = profile.location.de || translations.de.hero_location;
            }
            if (profile.headline) {
                translations.en.hero_title = profile.headline.en || translations.en.hero_title;
                translations.de.hero_title = profile.headline.de || translations.de.hero_title;
            }
            if (profile.bio) {
                translations.en.hero_desc = profile.bio.en || translations.en.hero_desc;
                translations.de.hero_desc = profile.bio.de || translations.de.hero_desc;
            }

            if (profile.resumeUrl) {
                const heroResumeLink = document.getElementById('heroResumeLink');
                if (heroResumeLink) heroResumeLink.setAttribute('href', profile.resumeUrl);
            }

            if (Array.isArray(profile.stack)) {
                const stackList = document.getElementById('stackList');
                if (stackList) {
                    stackList.innerHTML = profile.stack
                        .map(item => `<dt>${escapeHtml(item.label)}</dt><dd>${escapeHtml(item.items)}</dd>`)
                        .join('');
                }
            }

            if (profile.education) {
                const deg = document.getElementById('eduDegree');
                const school = document.getElementById('eduSchool');
                const meta = document.getElementById('eduMeta');
                const langs = document.getElementById('spokenLanguages');
                if (deg && profile.education.degree) deg.textContent = profile.education.degree;
                if (school && profile.education.school) school.textContent = profile.education.school;
                if (meta && profile.education.period) {
                    meta.textContent = profile.education.cgpa
                        ? `${profile.education.period} · CGPA ${profile.education.cgpa}`
                        : profile.education.period;
                }
                if (langs && profile.education.languages) langs.textContent = profile.education.languages;
            }

            if (Array.isArray(profile.featuredProjects)) {
                const summaryKeyMap = {
                    'Kanban-Project': 'proj_synapse',
                    'ship-optima': 'proj_shipoptima',
                    'Traffic-Risk-AI': 'proj_traffic'
                };
                profile.featuredProjects.forEach(p => {
                    const key = summaryKeyMap[p.repo];
                    if (key && p.summary) {
                        translations.en[`${key}_html`] = p.summary.en || translations.en[`${key}_html`];
                        translations.de[`${key}_html`] = p.summary.de || translations.de[`${key}_html`];
                    }
                });
            }

            updateLanguage(currentLang);
            return profile;
        } catch {
            return null;
        }
    }

    // Render GitHub Sync Snapshot + Optional Live GitHub Background Refresh
    function renderGitHubData(syncData, featuredReposSet, mode) {
        if (!syncData) return;
        latestSyncPayload = syncData;
        latestSyncMode = mode || 'actions';
        latestFeaturedSet = featuredReposSet;

        const repos = Array.isArray(syncData.repos) ? syncData.repos : [];
        const activity = (Array.isArray(syncData.activity) ? syncData.activity : [])
            .filter(item => !isExcludedRepoFullName(item.repo));

        const updatedWord = currentLang === 'de' ? 'Aktualisiert' : 'Updated';

        repos.forEach(repo => {
            const stampEl = document.querySelector(`[data-repo-updated="${CSS.escape(repo.name)}"]`);
            if (stampEl && repo.pushedAt) {
                stampEl.textContent = `${updatedWord} ${formatCompactDate(repo.pushedAt)}`;
            }
        });

        const statusEl = document.getElementById('githubSyncStatus');
        if (statusEl) {
            const sourceLabel = latestSyncMode === 'live'
                ? (currentLang === 'de' ? 'Live-GitHub-Sync' : 'Live GitHub Sync')
                : (currentLang === 'de' ? 'Via GitHub Actions synchronisiert' : 'Synced via GitHub Actions');
            const dateStr = formatShortDate(syncData.syncedAt || new Date().toISOString());
            statusEl.textContent = `${sourceLabel} · ${dateStr}`;
        }

        const activityList = document.getElementById('githubActivityList');
        if (activityList) {
            if (activity.length === 0) {
                activityList.innerHTML = '<li class="activity-placeholder">No recent public events found.</li>';
            } else {
                activityList.innerHTML = activity.slice(0, 5).map(item => `
                <li class="activity-item">
                  <a class="activity-repo" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.shortRepo || item.repo)} ↗</a>
                  <span class="activity-date">${escapeHtml(formatCompactDate(item.date))}</span>
                  <span class="activity-desc">${escapeHtml(localizeEventSummary(item.summary))}</span>
                </li>`).join('');
            }
        }

        const reposList = document.getElementById('githubReposList');
        if (reposList) {
            const skipRepos = new Set([
                ...featuredReposSet,
                'aryan740',
                'Portfolio',
                'LocalRepo',
                'Tesla-Clone',
                'Tic-Tac-Toe',
                'Rock-Paper-Scissors',
                'Currency-Convertor',
                'React'
            ]);
            const extraRepos = repos.filter(repo => {
                if (skipRepos.has(repo.name)) return false;
                return Boolean(repo.description) || repo.stars > 0;
            }).slice(0, 4);

            if (extraRepos.length > 0) {
                reposList.innerHTML = extraRepos.map(repo => {
                    const metaParts = [repo.language, repo.pushedAt ? formatCompactDate(repo.pushedAt) : '']
                        .filter(Boolean)
                        .join(' · ');
                    return `
                <a class="repo-item" href="${escapeHtml(repo.url)}" target="_blank" rel="noopener">
                  <div class="repo-item-head">
                    <span class="repo-item-name">${escapeHtml(repo.name)} ↗</span>
                    <span class="repo-item-meta">${escapeHtml(metaParts)}</span>
                  </div>
                  <p class="repo-item-desc">${escapeHtml(repo.description || 'Public repository synced from GitHub.')}</p>
                </a>`;
                }).join('');
            } else {
                // Only count real commit/PR contributions on external repos (never forks or stars)
                const externalContribs = [];
                const seenExt = new Set();
                for (const item of activity) {
                    const isRealCodeContrib =
                        item.kind === 'push' ||
                        item.kind === 'pr' ||
                        /^Pushed /i.test(item.summary || '') ||
                        /pull request/i.test(item.summary || '');
                    if (item.repo && !item.repo.startsWith('aryan740/') && isRealCodeContrib && !seenExt.has(item.repo)) {
                        seenExt.add(item.repo);
                        externalContribs.push(item);
                    }
                }

                const cards = externalContribs.slice(0, 2).map(item => `
                <a class="repo-item" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">
                  <div class="repo-item-head">
                    <span class="repo-item-name">${escapeHtml(item.repo)} ↗</span>
                    <span class="repo-item-meta">${currentLang === 'de' ? 'Beitrag' : 'Contribution'} · ${escapeHtml(formatCompactDate(item.date))}</span>
                  </div>
                  <p class="repo-item-desc">${escapeHtml(localizeEventSummary(item.summary))}</p>
                </a>`);

                cards.push(`
                <a class="repo-item" href="https://github.com/aryan740?tab=repositories" target="_blank" rel="noopener">
                  <div class="repo-item-head">
                    <span class="repo-item-name">${currentLang === 'de' ? 'Alle GitHub-Repositories' : 'Full GitHub Archive'} ↗</span>
                    <span class="repo-item-meta">${repos.length} ${currentLang === 'de' ? 'öffentlich' : 'public repos'}</span>
                  </div>
                  <p class="repo-item-desc">${currentLang === 'de'
                    ? 'Alle Hauptprojekte stehen oben; neu dokumentierte Repositories erscheinen automatisch hier.'
                    : 'All flagship projects are featured above; newly documented public repos appear here automatically.'}</p>
                </a>`);

                cards.push(`
                <a class="repo-item" href="https://github.com/aryan740/Portfolio/actions" target="_blank" rel="noopener">
                  <div class="repo-item-head">
                    <span class="repo-item-name">${currentLang === 'de' ? 'Automatisierter Sync-Workflow' : 'Automated Sync Pipeline'} ↗</span>
                    <span class="repo-item-meta">${currentLang === 'de' ? 'Alle 4h + Live' : '4h cron + Live API'}</span>
                  </div>
                  <p class="repo-item-desc">${currentLang === 'de'
                    ? 'GitHub Actions aktualisiert das Snapshot-JSON automatisch; der Browser prüft neue Commits im Hintergrund.'
                    : 'GitHub Actions refreshes the portfolio snapshot automatically while the browser checks recent pushes in the background.'}</p>
                </a>`);

                reposList.innerHTML = cards.join('');
            }
        }
    }

    async function fetchLiveGitHubCache(username) {
        const cacheKey = 'gh_live_cache_v2';
        const now = Date.now();
        try {
            const raw = sessionStorage.getItem(cacheKey);
            if (raw) {
                const cached = JSON.parse(raw);
                if (cached && now - cached.ts < 30 * 60 * 1000 && cached.data) {
                    return cached.data;
                }
            }

            const [reposRes, eventsRes] = await Promise.all([
                fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=15`),
                fetch(`https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=20`)
            ]);

            if (!reposRes.ok) return null;
            const rawRepos = await reposRes.json();
            const rawEvents = eventsRes.ok ? await eventsRes.json() : [];

            const repos = rawRepos
                .filter(r => !r.fork)
                .map(r => ({
                    name: r.name,
                    fullName: r.full_name,
                    description: r.description || '',
                    language: r.language || '',
                    stars: r.stargazers_count || 0,
                    forks: r.forks_count || 0,
                    homepage: r.homepage || '',
                    pushedAt: r.pushed_at,
                    url: r.html_url
                }));

            const seen = new Set();
            const activity = [];
            for (const ev of rawEvents) {
                const item = summarizeGitHubEvent(ev);
                if (!item) continue;
                const dedupeKey = `${item.repo}:${item.summary}:${(item.date || '').slice(0, 10)}`;
                if (seen.has(dedupeKey)) continue;
                seen.add(dedupeKey);
                activity.push(item);
                if (activity.length >= 6) break;
            }

            const payload = { syncedAt: new Date().toISOString(), repos, activity };
            sessionStorage.setItem(cacheKey, JSON.stringify({ ts: now, data: payload }));
            return payload;
        } catch {
            return null;
        }
    }

    async function initPortfolioSync() {
        const profile = await loadProfileManifest();
        const username = profile?.githubUsername || 'aryan740';
        const featuredSet = new Set(
            (profile?.featuredProjects || []).map(p => p.repo)
        );
        if (featuredSet.size === 0) {
            featuredSet.add('Kanban-Project');
            featuredSet.add('ship-optima');
            featuredSet.add('Traffic-Risk-AI');
        }

        let snapshot = null;
        try {
            const syncRes = await fetch('data/github-sync.json', { cache: 'no-cache' });
            if (syncRes.ok) {
                snapshot = await syncRes.json();
                renderGitHubData(snapshot, featuredSet, 'actions');
            }
        } catch {
            // Fall through to live API attempt
        }

        const liveData = await fetchLiveGitHubCache(username);
        if (liveData) {
            const snapshotTime = snapshot?.syncedAt ? new Date(snapshot.syncedAt).getTime() : 0;
            const newestRepoPush = liveData.repos[0]?.pushedAt
                ? new Date(liveData.repos[0].pushedAt).getTime()
                : 0;
            const newestEvent = liveData.activity[0]?.date
                ? new Date(liveData.activity[0].date).getTime()
                : 0;

            if (!snapshot || newestRepoPush > snapshotTime || newestEvent > snapshotTime) {
                const snapDesc = new Map((snapshot?.repos || []).map(r => [r.name, r.description]));
                liveData.repos = liveData.repos.map(r => ({
                    ...r,
                    description: r.description || snapDesc.get(r.name) || ''
                }));
                renderGitHubData(liveData, featuredSet, 'live');
            }
        }
    }

    initPortfolioSync();

    // Contact Form (Web3Forms)
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            submitBtn.textContent = currentLang === 'en' ? 'Sending...' : 'Senden...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            const formData = new FormData(contactForm);

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                const result = await response.json();

                if (result.success) {
                    formStatus.textContent = currentLang === 'en'
                        ? "Message sent successfully."
                        : "Nachricht erfolgreich gesendet.";
                    formStatus.style.color = "#16a34a";
                    contactForm.reset();
                } else {
                    formStatus.textContent = currentLang === 'en'
                        ? "Something went wrong. Please email directly."
                        : "Etwas ist schief gelaufen.";
                    formStatus.style.color = "#dc2626";
                }
            } catch {
                formStatus.textContent = "Network error.";
                formStatus.style.color = "#dc2626";
            } finally {
                setTimeout(() => {
                    submitBtn.textContent = translations[currentLang].form_send;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    formStatus.textContent = "";
                }, 4000);
            }
        });
    }
});
