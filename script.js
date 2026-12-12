document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    // Mobile Navigation Toggle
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

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    function syncThemeUI() {
        const isLight = html.getAttribute('data-theme') === 'light';
        if (themeToggle) {
            themeToggle.textContent = isLight ? 'Dark' : 'Light';
            themeToggle.setAttribute('aria-pressed', String(isLight));
        }
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        html.setAttribute('data-theme', 'light');
    } else {
        html.removeAttribute('data-theme');
    }
    syncThemeUI();

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (html.getAttribute('data-theme') === 'light') {
                html.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark');
            } else {
                html.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
            }
            syncThemeUI();
        });
    }

    // Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const tags = card.getAttribute('data-tags') || '';
                if (filterValue === 'all' || tags.split(/\s+/).includes(filterValue)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Smooth Scroll to Contact
    const contactTriggers = document.querySelectorAll('a[href="#contact"]');
    const contactSection = document.getElementById('contact');
    const firstInput = document.getElementById('name');

    if (contactSection) {
        contactTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                if (firstInput && trigger.classList.contains('btn-outline')) {
                    setTimeout(() => firstInput.focus(), 500);
                }
            });
        });
    }

    // EN / DE Translations
    const langToggle = document.getElementById('langToggle');
    const translatableElements = document.querySelectorAll('[data-i18n]');

    const translations = {
        en: {
            nav_projects: "Projects",
            nav_skills: "Skills",
            nav_edu: "Education",
            nav_contact: "Contact",
            hero_status: "Open to Software & Frontend Roles",
            hero_hi: "Hi, I'm",
            hero_desc_html: `Frontend &amp; Full-Stack Developer pursuing <strong>B.Tech CSE</strong> at SRMIST, Delhi NCR. I build responsive web apps with <strong>React</strong>, <strong>Tailwind CSS</strong>, <strong>Supabase</strong>, and <strong>FastAPI</strong>.`,
            btn_projects: "See Projects",
            btn_email: "Contact Me",
            quick_facts: "Quick facts",
            sec_languages: "Languages",
            sec_interests: "Interests",
            contact_header: "Get in touch",
            form_name: "Name",
            form_email: "Email",
            form_message: "Message",
            form_send: "Send Message"
        },
        de: {
            nav_projects: "Projekte",
            nav_skills: "Fähigkeiten",
            nav_edu: "Ausbildung",
            nav_contact: "Kontakt",
            hero_status: "Offen für Software- & Frontend-Rollen",
            hero_hi: "Hallo, ich bin",
            hero_desc_html: `Frontend- &amp; Full-Stack-Entwickler (<strong>B.Tech CSE</strong> an der SRMIST, Delhi NCR). Ich entwickle Web-Apps mit <strong>React</strong>, <strong>Tailwind CSS</strong>, <strong>Supabase</strong> und <strong>FastAPI</strong>.`,
            btn_projects: "Projekte ansehen",
            btn_email: "Kontakt",
            quick_facts: "Kurzprofil",
            sec_languages: "Sprachen",
            sec_interests: "Interessen",
            contact_header: "Kontakt aufnehmen",
            form_name: "Name",
            form_email: "E-Mail",
            form_message: "Nachricht",
            form_send: "Nachricht senden"
        }
    };

    let currentLang = localStorage.getItem('lang') || 'en';
    if (!translations[currentLang]) currentLang = 'en';

    function updateLanguage(lang) {
        if (langToggle) langToggle.textContent = lang === 'en' ? 'DE' : 'EN';

        translatableElements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key === 'hero_desc') {
                el.innerHTML = translations[lang].hero_desc_html;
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
                        ? "Message sent successfully!"
                        : "Nachricht erfolgreich gesendet!";
                    formStatus.style.color = "#22c55e";
                    contactForm.reset();
                } else {
                    formStatus.textContent = currentLang === 'en'
                        ? "Something went wrong."
                        : "Etwas ist schief gelaufen.";
                    formStatus.style.color = "#f87171";
                }
            } catch {
                formStatus.textContent = "Network error.";
                formStatus.style.color = "#f87171";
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
