document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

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
            proj_synapse_html: "Multi-tenant Kanban board for teams to organize tasks across five columns with live database sync via Supabase Realtime. Supports drag-and-drop, touch drag, keyboard navigation, invite links (<code>?join=</code>), role permissions (admin, manager, employee), checklists, comments, trash recovery, and CSV/JSON timeline exports.",
            proj_shipoptima_html: "Decision-support freight workbench calibrated for Indian corridors departing the Delhi NCR hub. Models upfront freight fees vs. hourly SLA breach penalties on an interactive 36-state/UT India map (<code>d3-geo</code> + TopoJSON), with a penalty breakeven curve, OSRM road routing, IATA volumetric billing, and 10 Vitest unit tests in CI.",
            proj_traffic_html: "Installable predictive traffic telemetry PWA hosted on GitHub Pages calling a containerized FastAPI + Scikit-Learn API on Hugging Face Spaces. Features live Open-Meteo weather auto-fill, a 5-waypoint Leaflet Route Risk Analyzer, 24-hour risk curve, 7×24 weekly heatmap, and a tabbed Model Card with calibration and <code>/explain</code> support.",
            sec_activity: "Recent GitHub Activity",
            sec_feed: "Commits & Contributions",
            sec_more_repos: "Additional Repositories",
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
            proj_synapse_html: "Mandantenfähiges Kanban-Board für Teams mit fünf Spalten und Live-Synchronisierung über Supabase Realtime. Unterstützt Drag-and-Drop, Touch, Tastaturnavigation, Einladungslinks (<code>?join=</code>), Rollenrechte, Checklisten, Kommentare, Papierkorb-Wiederherstellung und CSV/JSON-Export.",
            proj_shipoptima_html: "Logistik-Entscheidungstool für indische Korridore ab Delhi NCR. Vergleicht Frachtkosten und erwartete SLA-Verzugsstrafen auf einer interaktiven 36-Staaten-Karte (<code>d3-geo</code> + TopoJSON) inklusive Break-Even-Kurve, OSRM-Routing, IATA-Volumengewicht und 10 Vitest-Tests.",
            proj_traffic_html: "Installierbare Traffic-Risk-PWA auf GitHub Pages mit containerisierter FastAPI- &amp; Scikit-Learn-API auf Hugging Face Spaces. Bietet Live-Wetter über Open-Meteo, einen 5-Wegpunkte-Leaflet-Routen-Analyzer, 24h-Risikokurve, 7×24-Wochen-Heatmap und eine Model Card mit Kalibrierung.",
            sec_activity: "Aktuelle GitHub-Aktivität",
            sec_feed: "Commits & Beiträge",
            sec_more_repos: "Weitere Repositories",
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

    function updateLanguage(lang) {
        html.setAttribute('lang', lang);
        if (langToggle) langToggle.textContent = lang === 'en' ? 'DE' : 'EN';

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
    }

    updateLanguage(currentLang);

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'de' : 'en';
            localStorage.setItem('lang', currentLang);
            updateLanguage(currentLang);
        });
    }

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

        if (ev.type === 'PushEvent') {
            const count = ev.payload?.size ?? ev.payload?.commits?.length ?? 1;
            action = count === 1 ? 'Pushed 1 commit' : `Pushed ${count} commits`;
        } else if (ev.type === 'CreateEvent') {
            action = `Created ${ev.payload?.ref_type || 'repository'}`;
        } else if (ev.type === 'PullRequestEvent') {
            const act = ev.payload?.action || 'updated';
            action = `${act.charAt(0).toUpperCase() + act.slice(1)} pull request`;
        } else if (ev.type === 'WatchEvent') {
            action = 'Starred repository';
        } else if (ev.type === 'ForkEvent') {
            action = 'Forked repository';
        }

        return {
            repo: repoName,
            shortRepo,
            url: `https://github.com/${repoName}`,
            date: ev.created_at,
            summary: action
        };
    }

    // Hydrate Profile Data (from data/profile.json)
    async function loadProfileManifest() {
        try {
            const res = await fetch('data/profile.json', { cache: 'no-cache' });
            if (!res.ok) return null;
            const profile = await res.json();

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

            if (Array.isArray(profile.featuredProjects) && profile.featuredProjects.length > 0) {
                const workList = document.getElementById('workList');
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

                if (workList) {
                    workList.innerHTML = profile.featuredProjects.map((proj, idx) => {
                        const num = String(idx + 1).padStart(2, '0');
                        const tags = Array.isArray(proj.tags) ? proj.tags.join(' ') : 'react';
                        const i18nKey = summaryKeyMap[proj.repo] || '';
                        const summaryAttr = i18nKey ? ` data-i18n="${i18nKey}"` : '';
                        const summaryHtml = (proj.summary && (proj.summary[currentLang] || proj.summary.en)) || '';
                        const fallbackAttr = proj.fallbackGif
                            ? ` data-fallback="${escapeHtml(proj.fallbackGif)}"`
                            : '';

                        return `
        <article class="work-item${idx === 0 ? ' work-featured' : ''}" data-tags="${escapeHtml(tags)}" data-repo="${escapeHtml(proj.repo)}">
          <div class="work-meta">
            <span class="work-num">${num}</span>
            <span class="work-stack">${escapeHtml(proj.stack)}</span>
            <span class="work-updated" data-repo-updated="${escapeHtml(proj.repo)}"></span>
          </div>
          <div class="work-body">
            <div class="work-title-row">
              <h3>${escapeHtml(proj.title)}</h3>
              <div class="work-links">
                ${proj.liveUrl ? `<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener">${escapeHtml(proj.liveLabel || 'Live demo')} ↗</a>` : ''}
                ${proj.repoUrl ? `<a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener">Source ↗</a>` : ''}
              </div>
            </div>
            <p class="work-summary"${summaryAttr}>${summaryHtml}</p>
            ${proj.demoGif ? `
            <figure class="work-media">
              <img src="${escapeHtml(proj.demoGif)}"${fallbackAttr} alt="${escapeHtml(proj.demoAlt || proj.title)}" loading="lazy" />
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
                }
            }

            updateLanguage(currentLang);
            applyFilter(activeFilter);
            return profile;
        } catch {
            return null;
        }
    }

    // Render GitHub Sync Snapshot + Optional Live GitHub Background Refresh
    function renderGitHubData(syncData, featuredReposSet, sourceLabel) {
        if (!syncData) return;

        const repos = Array.isArray(syncData.repos) ? syncData.repos : [];
        const activity = (Array.isArray(syncData.activity) ? syncData.activity : [])
            .filter(item => !isExcludedRepoFullName(item.repo));

        // Update timestamps on featured projects
        repos.forEach(repo => {
            const stampEl = document.querySelector(`[data-repo-updated="${CSS.escape(repo.name)}"]`);
            if (stampEl && repo.pushedAt) {
                stampEl.textContent = `Updated ${formatCompactDate(repo.pushedAt)}`;
            }
        });

        // Update Sync Status label
        const statusEl = document.getElementById('githubSyncStatus');
        if (statusEl) {
            const dateStr = formatShortDate(syncData.syncedAt || new Date().toISOString());
            statusEl.textContent = `${sourceLabel} · ${dateStr}`;
        }

        // Render recent activity feed
        const activityList = document.getElementById('githubActivityList');
        if (activityList) {
            if (activity.length === 0) {
                activityList.innerHTML = '<li class="activity-placeholder">No recent public events found.</li>';
            } else {
                activityList.innerHTML = activity.slice(0, 5).map(item => `
                <li class="activity-item">
                  <a class="activity-repo" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.shortRepo || item.repo)} ↗</a>
                  <span class="activity-date">${escapeHtml(formatCompactDate(item.date))}</span>
                  <span class="activity-desc">${escapeHtml(item.summary)}</span>
                </li>`).join('');
            }
        }

        // Render additional public repositories or recent external contributions without cluttering with 2025 practice exercises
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
                    if (item.repo && !item.repo.startsWith('aryan740/') && !seenExt.has(item.repo)) {
                        seenExt.add(item.repo);
                        externalContribs.push(item);
                    }
                }

                const cards = externalContribs.slice(0, 2).map(item => `
                <a class="repo-item" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">
                  <div class="repo-item-head">
                    <span class="repo-item-name">${escapeHtml(item.repo)} ↗</span>
                    <span class="repo-item-meta">Contribution · ${escapeHtml(formatCompactDate(item.date))}</span>
                  </div>
                  <p class="repo-item-desc">${escapeHtml(item.summary)} on external collaborative repository.</p>
                </a>`);

                cards.push(`
                <a class="repo-item" href="https://github.com/aryan740?tab=repositories" target="_blank" rel="noopener">
                  <div class="repo-item-head">
                    <span class="repo-item-name">Full GitHub Archive ↗</span>
                    <span class="repo-item-meta">${repos.length} public repos</span>
                  </div>
                  <p class="repo-item-desc">All flagship projects are featured above; newly documented public repos appear here automatically via GitHub Actions.</p>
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
                renderGitHubData(snapshot, featuredSet, 'Synced via GitHub Actions');
            }
        } catch {
            // Fall through to live API attempt
        }

        // Background live check so newly pushed commits show up before next scheduled Action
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
                // Merge descriptions from snapshot when live API repo description is blank
                const snapDesc = new Map((snapshot?.repos || []).map(r => [r.name, r.description]));
                liveData.repos = liveData.repos.map(r => ({
                    ...r,
                    description: r.description || snapDesc.get(r.name) || ''
                }));
                renderGitHubData(liveData, featuredSet, 'Live GitHub Sync');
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
