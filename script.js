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
    html.setAttribute('data-theme', savedTheme === 'dark' ? 'dark' : 'light');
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
        filterBtns.forEach(b => {
            const isMatch = (b.getAttribute('data-filter') || 'all') === filterValue;
            b.classList.toggle('active', isMatch);
            b.setAttribute('aria-pressed', String(isMatch));
        });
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
            applyFilter(btn.getAttribute('data-filter') || 'all');
        });
    });

    // Email Copy Buttons (Hero + Contact)
    function bindCopyButton(btn) {
        if (!btn) return;
        btn.addEventListener('click', async () => {
            const email = btn.getAttribute('data-email') || 'aryangoyat2004@gmail.com';
            try {
                await navigator.clipboard.writeText(email);
                btn.textContent = currentLang === 'de' ? 'Kopiert' : 'Copied!';
            } catch {
                btn.textContent = email;
            }
            setTimeout(() => {
                btn.textContent = translations[currentLang].copy_btn || 'Copy';
            }, 2200);
        });
    }
    bindCopyButton(document.getElementById('copyEmailBtn'));
    bindCopyButton(document.getElementById('heroCopyEmailBtn'));

    // EN / DE Translations
    const langToggle = document.getElementById('langToggle');

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatInlineCode(str) {
        return escapeHtml(str).replace(/`([^`]+)`/g, '<code>$1</code>');
    }

    function buildHeroHeadlineHtml(lang, plainHeadline) {
        const phraseEn = 'thoughtful web tools';
        const phraseDe = 'klare, schnelle Web-Tools';
        const svg = '<svg viewBox="0 0 260 16" preserveAspectRatio="none" aria-hidden="true"><path d="M3 12 C 62 4, 178 3, 257 11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" /></svg>';

        if (lang === 'en' && plainHeadline.includes(phraseEn)) {
            return escapeHtml(plainHeadline).replace(
                phraseEn,
                `<span class="ink-underline">${phraseEn}${svg}</span>`
            );
        }
        if (lang === 'de' && plainHeadline.includes(phraseDe)) {
            return escapeHtml(plainHeadline).replace(
                phraseDe,
                `<span class="ink-underline">${phraseDe}${svg}</span>`
            );
        }
        return escapeHtml(plainHeadline);
    }

    const translations = {
        en: {
            nav_work: "Selected Work",
            nav_demo: "Interactive Demo",
            nav_stack: "Stack & Tools",
            nav_edu: "Education",
            nav_resume: "Resume",
            nav_contact: "Get in touch",
            hero_location: "Delhi NCR, India · B.Tech CSE @ SRMIST · Open to SWE & Frontend Roles",
            hero_title_raw: "I’m Aryan — a frontend & full-stack developer building thoughtful web tools.",
            hero_desc: "I build fast, maintainable interfaces with React and Tailwind CSS, backed by PostgreSQL, Supabase, and FastAPI. Currently a B.Tech CSE student (Class of 2027, CGPA 9.42) seeking software engineering and frontend opportunities.",
            btn_work: "View selected work",
            link_resume: "Resume / CV ↗",
            link_resume_plain: "View & Print CV ↗",
            work_subtitle: "Open any case study for architecture, decisions, and lessons learned.",
            filter_all: "All",
            btn_case_study: "Read case study →",
            btn_try_mini: "Try interactive mini-demo ↓",
            zoom_hint: "View case study →",
            copy_btn: "Copy",
            mini_eyebrow: "Interactive Frontend Demo · Synapse State Engine",
            mini_title: "Try Synapse’s task state, drag-and-drop & keyboard controls",
            mini_desc: "A live client-side simulation showing how Synapse manages column transitions, priority filtering, optimistic additions, and accessible keyboard movement without requiring workspace sign-in.",
            mini_reset: "Reset board",
            mini_add_btn: "Add task",
            col_todo: "To Do",
            col_progress: "In Progress",
            col_done: "Done",
            proj_synapse_html: "Multi-tenant Kanban board for teams to track work across five columns with live Supabase Realtime sync, role-based access control, checklists, soft-delete recovery, and CSV/JSON exports.",
            proj_shipoptima_html: "Freight decision-support workbench calibrated for Indian corridors departing Delhi NCR. Compares upfront carrier freight fees against expected SLA breach penalties on a 36-state/UT d3-geo map.",
            proj_traffic_html: "Installable predictive traffic telemetry PWA on GitHub Pages backed by a Dockerized FastAPI + Scikit-Learn service on Hugging Face Spaces, featuring Open-Meteo weather auto-fill, 5-waypoint Leaflet routing, and /explain attribution.",
            sec_activity: "Recent GitHub Activity",
            sec_feed: "Commits & Contributions",
            sec_more_repos: "Repository & Sync Status",
            browse_repos: "Browse all repositories on GitHub ↗",
            sec_languages: "Spoken Languages",
            contact_note: "I’m currently available for software engineering and frontend roles (Class of 2027). Reach out directly or send a message below.",
            form_name: "Name",
            form_email: "Email",
            form_message: "Message",
            form_send: "Send message"
        },
        de: {
            nav_work: "Ausgewählte Projekte",
            nav_demo: "Interaktive Demo",
            nav_stack: "Stack & Tools",
            nav_edu: "Ausbildung",
            nav_resume: "Lebenslauf",
            nav_contact: "Kontakt",
            hero_location: "Delhi NCR, Indien · B.Tech CSE @ SRMIST · Offen für SWE- & Frontend-Rollen",
            hero_title_raw: "Ich bin Aryan — Frontend- & Full-Stack-Entwickler für klare, schnelle Web-Tools.",
            hero_desc: "Ich entwickle schnelle, wartbare Interfaces mit React und Tailwind CSS, kombiniert mit PostgreSQL, Supabase und FastAPI. Derzeit B.Tech-CSE-Student (Abschluss 2027, CGPA 9,42) auf der Suche nach Software-Engineering- und Frontend-Rollen.",
            btn_work: "Projekte ansehen",
            link_resume: "Lebenslauf ↗",
            link_resume_plain: "Lebenslauf / Drucken ↗",
            work_subtitle: "Öffnen Sie eine Fallstudie für Architektur, Entscheidungen und Erkenntnisse.",
            filter_all: "Alle",
            btn_case_study: "Fallstudie öffnen →",
            btn_try_mini: "Interaktive Demo testen ↓",
            zoom_hint: "Fallstudie →",
            copy_btn: "Kopieren",
            mini_eyebrow: "Interaktive Frontend-Demo · Synapse State Engine",
            mini_title: "Synapse-Statuswechsel, Drag-and-Drop & Tastatursteuerung testen",
            mini_desc: "Eine clientseitige Simulation, die Spaltenwechsel, Prioritätsfilter, neue Aufgaben und barrierefreie Tastatursteuerung direkt im Browser zeigt.",
            mini_reset: "Zurücksetzen",
            mini_add_btn: "Hinzufügen",
            col_todo: "Offen",
            col_progress: "In Arbeit",
            col_done: "Erledigt",
            proj_synapse_html: "Mandantenfähiges Kanban-Board für Teams mit fünf Spalten, Supabase-Realtime-Synchronisierung, rollenbasierter Zugriffskontrolle, Checklisten, Papierkorb-Wiederherstellung und CSV/JSON-Export.",
            proj_shipoptima_html: "Logistik-Entscheidungstool für indische Korridore ab Delhi NCR. Vergleicht Frachtkosten und erwartete SLA-Verzugsstrafen auf einer interaktiven 36-Staaten-Karte mit d3-geo.",
            proj_traffic_html: "Installierbare Traffic-Risk-PWA auf GitHub Pages mit containerisierter FastAPI- & Scikit-Learn-API auf Hugging Face Spaces inklusive Open-Meteo-Livewetter, Leaflet-Routen-Scan und /explain-Erklärbarkeit.",
            sec_activity: "Aktuelle GitHub-Aktivität",
            sec_feed: "Commits & Beiträge",
            sec_more_repos: "Repository- & Sync-Status",
            browse_repos: "Alle Repositories auf GitHub ansehen ↗",
            sec_languages: "Sprachen",
            contact_note: "Ich bin offen für Software-Engineering- und Frontend-Rollen (Abschluss 2027). Schreiben Sie mir gern direkt oder über das Formular.",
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
        document.getElementById('lightboxCloseBtn')?.focus();
    }

    function closeLightbox() {
        if (!lightbox || lightbox.hasAttribute('hidden')) return;
        lightbox.setAttribute('hidden', '');
        if (lightboxImg) lightboxImg.src = '';
        if (!caseDrawer || caseDrawer.hasAttribute('hidden')) {
            document.body.style.overflow = '';
        }
        if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
            lastLightboxTrigger.focus();
        }
    }

    if (lightbox) {
        lightbox.querySelectorAll('[data-lightbox-close]').forEach(el => {
            el.addEventListener('click', closeLightbox);
        });
    }

    // Full-Height Case Study Drawer
    const caseDrawer = document.getElementById('caseStudyDrawer');
    const drawerKicker = document.getElementById('drawerKicker');
    const drawerTitle = document.getElementById('drawerTitle');
    const drawerBody = document.getElementById('drawerBody');
    const drawerLinks = document.getElementById('drawerLinks');
    const drawerPrevBtn = document.getElementById('drawerPrevBtn');
    const drawerNextBtn = document.getElementById('drawerNextBtn');
    let activeDrawerRepo = null;
    let lastDrawerTrigger = null;

    const FALLBACK_PROJECTS = [
        {
            repo: 'Kanban-Project',
            title: { en: 'Synapse — Real-Time Team Kanban Board', de: 'Synapse — Echtzeit-Kanban-Board für Teams' },
            stack: 'React 19 · Tailwind CSS · Supabase · Vite',
            liveUrl: 'https://aryan740.github.io/Kanban-Project/',
            liveLabel: { en: 'Live app (sign-in required)', de: 'Live-App (Anmeldung nötig)' },
            repoUrl: 'https://github.com/aryan740/Kanban-Project',
            demoGif: 'assets/synapse-demo.gif',
            demoAlt: 'Synapse Kanban board demo moving a task between columns and filtering by priority',
            caseStudy: {
                en: {
                    problem: 'Small engineering teams need workspace separation and granular role controls without enterprise tracker overhead.',
                    contribution: 'Built the React 19 UI, Supabase RLS & Realtime synchronization, role-aware modal logic, and soft-delete trash recovery.',
                    stackDetails: 'React 19, Vite, Tailwind CSS, Supabase Auth, PostgreSQL (RLS), Supabase Realtime.',
                    architecture: ['TaskContext normalizes org tasks and merges Realtime payloads.', 'Database RLS enforces tenant scoping across org IDs.'],
                    decisions: ['Made soft deletes optimistic while updating `is_deleted` and `task_logs` concurrently.'],
                    functionalityLearnings: 'Learned how optimistic UI updates interact with Postgres Realtime echoes.'
                }
            }
        }
    ];

    function getFeaturedList() {
        return (loadedProfile?.featuredProjects && loadedProfile.featuredProjects.length > 0)
            ? loadedProfile.featuredProjects
            : FALLBACK_PROJECTS;
    }

    function renderDrawerContent(repoName) {
        const list = getFeaturedList();
        const idx = list.findIndex(p => p.repo === repoName);
        if (idx === -1) return;
        const proj = list[idx];
        activeDrawerRepo = proj.repo;

        const num = String(idx + 1).padStart(2, '0');
        const title = typeof proj.title === 'object' ? (proj.title[currentLang] || proj.title.en) : (proj.title || '');
        const liveLabel = typeof proj.liveLabel === 'object' ? (proj.liveLabel[currentLang] || proj.liveLabel.en) : (proj.liveLabel || 'Live demo');
        const cs = (proj.caseStudy && (proj.caseStudy[currentLang] || proj.caseStudy.en)) || {};

        const labels = currentLang === 'de'
            ? {
                kicker: 'Fallstudie',
                problem: '1. Das reale Problem',
                contribution: '2. Mein Beitrag',
                stack: '3. Technologie-Stack',
                arch: '4. Systemarchitektur',
                decisions: '5. Technische Entscheidungen & Herausforderungen',
                learnings: '6. Funktionalität & Erkenntnisse',
                demoLink: 'Interaktive Demo im Portfolio ↓',
                prev: '← Vorheriges',
                next: 'Nächstes →'
            }
            : {
                kicker: 'Case Study',
                problem: '1. The Real-World Problem',
                contribution: '2. My Contribution',
                stack: '3. Technology Stack',
                arch: '4. System Architecture',
                decisions: '5. Technical Decisions & Challenges',
                learnings: '6. Actual Functionality & Learnings',
                demoLink: 'Try Synapse mini-demo ↓',
                prev: '← Previous',
                next: 'Next →'
            };

        if (drawerKicker) drawerKicker.textContent = `${num} · ${labels.kicker} · ${proj.stack}`;
        if (drawerTitle) drawerTitle.textContent = title;
        if (drawerPrevBtn) drawerPrevBtn.textContent = labels.prev;
        if (drawerNextBtn) drawerNextBtn.textContent = labels.next;

        if (drawerBody) {
            const archHtml = Array.isArray(cs.architecture)
                ? `<ul>${cs.architecture.map(item => `<li>${formatInlineCode(item)}</li>`).join('')}</ul>`
                : `<p>${formatInlineCode(cs.architecture || '')}</p>`;

            const decHtml = Array.isArray(cs.decisions)
                ? `<ul>${cs.decisions.map(item => `<li>${formatInlineCode(item)}</li>`).join('')}</ul>`
                : `<p>${formatInlineCode(cs.decisions || '')}</p>`;

            drawerBody.innerHTML = `
              ${proj.demoGif ? `
              <div class="drawer-preview">
                <button class="work-media-btn" type="button" id="drawerZoomPreview" aria-label="Expand preview image">
                  <img src="${escapeHtml(proj.demoGif)}" alt="${escapeHtml(proj.demoAlt || title)}" />
                </button>
              </div>` : ''}

              <section class="drawer-section">
                <h3>${escapeHtml(labels.problem)}</h3>
                <p>${formatInlineCode(cs.problem || '')}</p>
              </section>

              <section class="drawer-section">
                <h3>${escapeHtml(labels.contribution)}</h3>
                <p>${formatInlineCode(cs.contribution || '')}</p>
              </section>

              <section class="drawer-section">
                <h3>${escapeHtml(labels.stack)}</h3>
                <p>${formatInlineCode(cs.stackDetails || proj.stack || '')}</p>
              </section>

              <section class="drawer-section">
                <h3>${escapeHtml(labels.arch)}</h3>
                ${archHtml}
              </section>

              <section class="drawer-section">
                <h3>${escapeHtml(labels.decisions)}</h3>
                ${decHtml}
              </section>

              <section class="drawer-section">
                <h3>${escapeHtml(labels.learnings)}</h3>
                <p>${formatInlineCode(cs.functionalityLearnings || '')}</p>
              </section>
            `;

            const zoomBtn = document.getElementById('drawerZoomPreview');
            if (zoomBtn) {
                const img = zoomBtn.querySelector('img');
                if (proj.fallbackGif && img) {
                    img.addEventListener('error', () => {
                        if (img.getAttribute('src') !== proj.fallbackGif) {
                            img.setAttribute('src', proj.fallbackGif);
                        }
                    }, { once: true });
                }
                zoomBtn.addEventListener('click', () => {
                    const caption = proj.caption ? (proj.caption[currentLang] || proj.caption.en) : title;
                    openLightbox(img?.getAttribute('src') || proj.demoGif, proj.demoAlt || title, caption, zoomBtn);
                });
            }
            drawerBody.scrollTop = 0;
        }

        if (drawerLinks) {
            const demoAnchor = proj.repo === 'Kanban-Project'
                ? `<button type="button" id="drawerJumpDemo">${escapeHtml(labels.demoLink)}</button>`
                : '';
            drawerLinks.innerHTML = `
              ${proj.liveUrl ? `<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener">${escapeHtml(liveLabel)} ↗</a>` : ''}
              ${proj.repoUrl ? `<a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
              ${demoAnchor}
            `;
            document.getElementById('drawerJumpDemo')?.addEventListener('click', () => {
                closeCaseDrawer();
                document.getElementById('synapse-demo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }
    }

    function openCaseDrawer(repoName, triggerEl) {
        if (!caseDrawer) return;
        lastDrawerTrigger = triggerEl || document.activeElement;
        renderDrawerContent(repoName);
        caseDrawer.removeAttribute('hidden');
        document.body.style.overflow = 'hidden';
        document.getElementById('drawerCloseBtn')?.focus();
    }

    function closeCaseDrawer() {
        if (!caseDrawer || caseDrawer.hasAttribute('hidden')) return;
        caseDrawer.setAttribute('hidden', '');
        activeDrawerRepo = null;
        document.body.style.overflow = '';
        if (lastDrawerTrigger && typeof lastDrawerTrigger.focus === 'function') {
            lastDrawerTrigger.focus();
        }
    }

    if (caseDrawer) {
        caseDrawer.querySelectorAll('[data-drawer-close]').forEach(el => {
            el.addEventListener('click', closeCaseDrawer);
        });
        drawerPrevBtn?.addEventListener('click', () => {
            const list = getFeaturedList();
            const i = list.findIndex(p => p.repo === activeDrawerRepo);
            const prevIdx = (i - 1 + list.length) % list.length;
            renderDrawerContent(list[prevIdx].repo);
        });
        drawerNextBtn?.addEventListener('click', () => {
            const list = getFeaturedList();
            const i = list.findIndex(p => p.repo === activeDrawerRepo);
            const nextIdx = (i + 1) % list.length;
            renderDrawerContent(list[nextIdx].repo);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (lightbox && !lightbox.hasAttribute('hidden')) {
                closeLightbox();
                return;
            }
            if (caseDrawer && !caseDrawer.hasAttribute('hidden')) {
                closeCaseDrawer();
            }
        }
    });

    function bindCaseTriggers(scopeEl) {
        (scopeEl || document).querySelectorAll('[data-open-case]').forEach(btn => {
            if (btn.dataset.caseBound) return;
            btn.dataset.caseBound = 'true';
            btn.addEventListener('click', () => {
                openCaseDrawer(btn.getAttribute('data-open-case'), btn);
            });
        });
    }
    bindCaseTriggers(document);

    // Interactive Synapse Mini-Demo (3 columns, drag-and-drop, keyboard moves, priority filter)
    const MINI_STORAGE_KEY = 'synapse_mini_demo_v1';
    const DEFAULT_MINI_TASKS = [
        { id: 't1', title: 'Enforce org_id scope in RLS', priority: 'high', status: 'todo' },
        { id: 't2', title: 'Add keyboard arrow card controls', priority: 'medium', status: 'todo' },
        { id: 't3', title: 'Filter deleted UPDATE echoes in Realtime', priority: 'high', status: 'in_progress' },
        { id: 't4', title: 'Export task timeline to CSV', priority: 'low', status: 'done' }
    ];

    function loadMiniTasks() {
        try {
            const raw = sessionStorage.getItem(MINI_STORAGE_KEY);
            if (!raw) return DEFAULT_MINI_TASKS.map(t => ({ ...t }));
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_MINI_TASKS.map(t => ({ ...t }));
        } catch {
            return DEFAULT_MINI_TASKS.map(t => ({ ...t }));
        }
    }

    let miniTasks = loadMiniTasks();
    let miniFilter = 'all';
    let draggedTaskId = null;

    const miniLogEl = document.getElementById('miniActionLog');
    const colOrder = ['todo', 'in_progress', 'done'];
    const colNames = {
        en: { todo: 'To Do', in_progress: 'In Progress', done: 'Done' },
        de: { todo: 'Offen', in_progress: 'In Arbeit', done: 'Erledigt' }
    };

    function saveMiniTasks() {
        try {
            sessionStorage.setItem(MINI_STORAGE_KEY, JSON.stringify(miniTasks));
        } catch {
            // Ignore storage restrictions
        }
    }

    function logMiniAction(msg) {
        if (miniLogEl) miniLogEl.textContent = `${currentLang === 'de' ? 'Status-Log' : 'State log'}: ${msg}`;
    }

    function moveMiniTask(id, nextStatus) {
        const task = miniTasks.find(t => t.id === id);
        if (!task || task.status === nextStatus) return;
        const prev = task.status;
        task.status = nextStatus;
        saveMiniTasks();
        renderMiniBoard();
        const names = colNames[currentLang] || colNames.en;
        logMiniAction(`"${task.title}" · ${names[prev]} → ${names[nextStatus]}`);
    }

    function removeMiniTask(id) {
        const task = miniTasks.find(t => t.id === id);
        if (!task) return;
        miniTasks = miniTasks.filter(t => t.id !== id);
        saveMiniTasks();
        renderMiniBoard();
        logMiniAction(currentLang === 'de' ? `Aufgabe entfernt: "${task.title}"` : `Removed "${task.title}"`);
    }

    function renderMiniBoard() {
        const lists = {
            todo: document.querySelector('[data-col-list="todo"]'),
            in_progress: document.querySelector('[data-col-list="in_progress"]'),
            done: document.querySelector('[data-col-list="done"]')
        };

        colOrder.forEach(status => {
            const container = lists[status];
            const countBadge = document.querySelector(`[data-col-count="${status}"]`);
            if (!container) return;

            const matching = miniTasks.filter(t =>
                t.status === status && (miniFilter === 'all' || t.priority === miniFilter)
            );
            if (countBadge) countBadge.textContent = String(matching.length);

            if (matching.length === 0) {
                container.innerHTML = `<p class="mini-empty-col">${currentLang === 'de' ? 'Keine Aufgaben' : 'No matching tasks'}</p>`;
                return;
            }

            const idxCol = colOrder.indexOf(status);
            const canLeft = idxCol > 0;
            const canRight = idxCol < colOrder.length - 1;

            container.innerHTML = matching.map(task => `
              <article class="mini-task" role="listitem" draggable="true" data-task-id="${escapeHtml(task.id)}">
                <div class="mini-task-top">
                  <p class="mini-task-title">${escapeHtml(task.title)}</p>
                  <button class="mini-ctrl-btn" type="button" data-task-remove="${escapeHtml(task.id)}" aria-label="Delete ${escapeHtml(task.title)}" title="Delete">×</button>
                </div>
                <div class="mini-task-foot">
                  <span class="mini-priority" data-priority="${escapeHtml(task.priority)}">${escapeHtml(task.priority)}</span>
                  <div class="mini-task-controls">
                    <button class="mini-ctrl-btn" type="button" data-task-move="${escapeHtml(task.id)}" data-dir="-1" ${canLeft ? '' : 'disabled'} aria-label="Move ${escapeHtml(task.title)} left">←</button>
                    <button class="mini-ctrl-btn" type="button" data-task-move="${escapeHtml(task.id)}" data-dir="1" ${canRight ? '' : 'disabled'} aria-label="Move ${escapeHtml(task.title)} right">→</button>
                  </div>
                </div>
              </article>
            `).join('');
        });

        document.querySelectorAll('.mini-task').forEach(card => {
            card.addEventListener('dragstart', (e) => {
                draggedTaskId = card.getAttribute('data-task-id');
                if (e.dataTransfer) {
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('text/plain', draggedTaskId || '');
                }
            });
            card.addEventListener('dragend', () => {
                draggedTaskId = null;
                document.querySelectorAll('.mini-col').forEach(c => c.classList.remove('is-drop-target'));
            });
        });

        document.querySelectorAll('[data-task-move]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-task-move');
                const dir = Number(btn.getAttribute('data-dir'));
                const task = miniTasks.find(t => t.id === id);
                if (!task) return;
                const nextIdx = colOrder.indexOf(task.status) + dir;
                if (nextIdx >= 0 && nextIdx < colOrder.length) {
                    moveMiniTask(id, colOrder[nextIdx]);
                }
            });
        });

        document.querySelectorAll('[data-task-remove]').forEach(btn => {
            btn.addEventListener('click', () => {
                removeMiniTask(btn.getAttribute('data-task-remove'));
            });
        });
    }

    document.querySelectorAll('.mini-col').forEach(colEl => {
        const colStatus = colEl.getAttribute('data-col');
        colEl.addEventListener('dragover', (e) => {
            e.preventDefault();
            colEl.classList.add('is-drop-target');
        });
        colEl.addEventListener('dragleave', () => {
            colEl.classList.remove('is-drop-target');
        });
        colEl.addEventListener('drop', (e) => {
            e.preventDefault();
            colEl.classList.remove('is-drop-target');
            const id = draggedTaskId || e.dataTransfer?.getData('text/plain');
            if (id && colStatus) moveMiniTask(id, colStatus);
        });
    });

    document.querySelectorAll('[data-mini-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            miniFilter = btn.getAttribute('data-mini-filter') || 'all';
            document.querySelectorAll('[data-mini-filter]').forEach(b => {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-pressed', String(active));
            });
            renderMiniBoard();
            logMiniAction(currentLang === 'de' ? `Prioritätsfilter: ${miniFilter}` : `Priority filter set to "${miniFilter}"`);
        });
    });

    document.getElementById('miniAddForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('miniTaskInput');
        const prio = document.getElementById('miniPrioritySelect');
        const title = input?.value.trim();
        if (!title) return;
        const priority = prio?.value || 'medium';
        miniTasks.unshift({
            id: `t_${Date.now()}`,
            title,
            priority,
            status: 'todo'
        });
        saveMiniTasks();
        if (miniFilter !== 'all' && miniFilter !== priority) {
            miniFilter = 'all';
            document.querySelectorAll('[data-mini-filter]').forEach(b => {
                const active = b.getAttribute('data-mini-filter') === 'all';
                b.classList.toggle('active', active);
                b.setAttribute('aria-pressed', String(active));
            });
        }
        renderMiniBoard();
        if (input) input.value = '';
        logMiniAction(currentLang === 'de' ? `Hinzugefügt: "${title}"` : `Added "${title}" to To Do`);
    });

    document.getElementById('miniResetBtn')?.addEventListener('click', () => {
        miniTasks = DEFAULT_MINI_TASKS.map(t => ({ ...t }));
        miniFilter = 'all';
        document.querySelectorAll('[data-mini-filter]').forEach(b => {
            const active = b.getAttribute('data-mini-filter') === 'all';
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', String(active));
        });
        saveMiniTasks();
        renderMiniBoard();
        logMiniAction(currentLang === 'de' ? 'Board zurückgesetzt' : 'Reset board to default workspace state');
    });

    renderMiniBoard();

    // Formatting & GitHub Sync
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
            const caption = proj.caption ? (proj.caption[currentLang] || proj.caption.en || '') : '';
            const highlights = proj.highlights ? (proj.highlights[currentLang] || proj.highlights.en || []) : [];
            const fallbackAttr = proj.fallbackGif ? ` data-fallback="${escapeHtml(proj.fallbackGif)}"` : '';
            const extraDemoBtn = proj.repo === 'Kanban-Project'
                ? `<a class="inline-action-link" href="#synapse-demo" data-i18n="btn_try_mini">${escapeHtml(translations[currentLang].btn_try_mini)}</a>`
                : '';

            return `
        <article class="work-item" data-tags="${escapeHtml(tags)}" data-repo="${escapeHtml(proj.repo)}" id="proj-${escapeHtml(proj.repo)}">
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
            <div class="work-card-actions">
              <button class="case-study-btn" type="button" data-open-case="${escapeHtml(proj.repo)}" data-i18n="btn_case_study">${escapeHtml(translations[currentLang].btn_case_study)}</button>
              ${extraDemoBtn}
            </div>
            ${proj.demoGif ? `
            <figure class="work-media gallery-frame">
              <button class="work-media-btn" type="button" data-open-case="${escapeHtml(proj.repo)}" aria-label="Open case study: ${escapeHtml(title)}">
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

        bindCaseTriggers(workList);
        applyFilter(activeFilter);
    }

    function updateLanguage(lang) {
        html.setAttribute('lang', lang);
        if (langToggle) langToggle.textContent = lang === 'en' ? 'DE' : 'EN';
        document.querySelectorAll('#copyEmailBtn, #heroCopyEmailBtn').forEach(btn => {
            btn.textContent = translations[lang].copy_btn || 'Copy';
        });

        if (loadedProfile) {
            renderFeaturedProjects(loadedProfile);
        }

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key === 'hero_title_html') {
                el.innerHTML = buildHeroHeadlineHtml(lang, translations[lang].hero_title_raw);
            } else if (key === 'proj_synapse' && translations[lang].proj_synapse_html) {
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

        renderMiniBoard();

        if (activeDrawerRepo && caseDrawer && !caseDrawer.hasAttribute('hidden')) {
            renderDrawerContent(activeDrawerRepo);
        }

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
                translations.en.hero_title_raw = profile.headline.en || translations.en.hero_title_raw;
                translations.de.hero_title_raw = profile.headline.de || translations.de.hero_title_raw;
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
