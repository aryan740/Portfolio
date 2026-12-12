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
    const workItems = document.querySelectorAll('.work-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            const filterValue = btn.getAttribute('data-filter');

            workItems.forEach(item => {
                const tags = item.getAttribute('data-tags') || '';
                if (filterValue === 'all' || tags.split(/\s+/).includes(filterValue)) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // EN / DE Translations
    const langToggle = document.getElementById('langToggle');
    const translatableElements = document.querySelectorAll('[data-i18n]');

    const translations = {
        en: {
            nav_work: "Selected Work",
            nav_stack: "Stack & Tools",
            nav_edu: "Education",
            nav_contact: "Get in touch",
            hero_location: "Delhi NCR, India · B.Tech CSE @ SRMIST",
            hero_title: "I’m Aryan — a frontend & full-stack developer building thoughtful web tools.",
            hero_desc: "I focus on fast, maintainable interfaces in React and Tailwind CSS, backed by PostgreSQL, Supabase, and Python APIs. Currently looking for software engineering and frontend roles.",
            btn_work: "View selected work",
            proj_synapse_html: "Multi-tenant Kanban board for teams to organize tasks across five columns with live database sync via Supabase Realtime. Supports drag-and-drop, touch drag, keyboard navigation, invite links (<code>?join=</code>), role permissions (admin, manager, employee), checklists, comments, trash recovery, and CSV/JSON timeline exports.",
            proj_shipoptima: "Logistics decision-support interface that weighs carrier freight fees against expected SLA breach penalties across transit corridors, letting dispatchers compare total risk-adjusted shipping cost interactively.",
            proj_traffic: "Decoupled frontend calling a containerized FastAPI inference service deployed on Hugging Face Spaces. Uses a Random Forest classifier trained with SMOTE on weather, time-of-day, and road infrastructure features.",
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
            hero_desc: "Mein Fokus liegt auf wartbaren Interfaces mit React und Tailwind CSS, kombiniert mit PostgreSQL, Supabase und Python-APIs. Derzeit offen für Software-Engineering- und Frontend-Rollen.",
            btn_work: "Projekte ansehen",
            proj_synapse_html: "Mandantenfähiges Kanban-Board für Teams mit fünf Spalten und Live-Synchronisierung über Supabase Realtime. Unterstützt Drag-and-Drop, Touch, Tastaturnavigation, Einladungslinks (<code>?join=</code>), Rollenrechte, Checklisten, Kommentare, Papierkorb-Wiederherstellung und CSV/JSON-Export.",
            proj_shipoptima: "Logistik-Dashboard zum Vergleich von Frachtkosten und erwarteten SLA-Verzugsstrafen entlang von Lieferkorridoren mit interaktiver Risiko-Kosten-Analyse.",
            proj_traffic: "Entkoppeltes Frontend mit angebundener, containerisierter FastAPI-Inferenz auf Hugging Face Spaces. Nutzt einen Random-Forest-Klassifikator (mit SMOTE) für Wetter-, Zeit- und Straßendaten.",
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

        translatableElements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key === 'proj_synapse') {
                el.innerHTML = translations[lang].proj_synapse_html;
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
