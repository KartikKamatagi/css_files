document.addEventListener('DOMContentLoaded', () => {
    
    // --- Theme Toggle (dark/light) ---
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('theme-sun');
    const moonIcon = document.getElementById('theme-moon');

    function applyTheme(theme){
        const root = document.documentElement;
        if(theme === 'light'){
            root.style.setProperty('--bg', '#f8fafc');
            root.style.setProperty('--muted', '#475569');
            root.style.setProperty('--accent', '#4f46e5');
            root.style.setProperty('--accent-2', '#06b6d4');
            document.body.classList.remove('bg-gray-900');
            document.body.classList.add('bg-white');
            if(sunIcon) sunIcon.classList.add('hidden');
            if(moonIcon) moonIcon.classList.remove('hidden');
            if(themeToggle) themeToggle.setAttribute('aria-pressed','true');
        } else {
            root.style.setProperty('--bg', '#0f1724');
            root.style.setProperty('--muted', '#94a3b8');
            root.style.setProperty('--accent', '#7c3aed');
            root.style.setProperty('--accent-2', '#06b6d4');
            document.body.classList.remove('bg-white');
            document.body.classList.add('bg-gray-900');
            if(sunIcon) sunIcon.classList.remove('hidden');
            if(moonIcon) moonIcon.classList.add('hidden');
            if(themeToggle) themeToggle.setAttribute('aria-pressed','false');
        }
        try{ localStorage.setItem('theme', theme); }catch(e){/*ignore*/}
    }

    // initialize theme from localStorage or prefers-color-scheme
    const savedTheme = localStorage.getItem('theme');
    if(savedTheme){ applyTheme(savedTheme); }
    else {
        const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
        applyTheme(prefersLight ? 'light' : 'dark');
    }

    if(themeToggle){
        themeToggle.addEventListener('click', () => {
            const pressed = themeToggle.getAttribute('aria-pressed') === 'true';
            applyTheme(pressed ? 'dark' : 'light');
        });
    }

    // --- Typing Effect ---
    const subtitleText = "A motivated BCA graduate passionate about technology and software development.";
    const subtitleElement = document.getElementById('typing-subtitle');
    let charIndex = 0;
    
    function typeSubtitle() {
        if (subtitleElement && charIndex < subtitleText.length) {
            subtitleElement.textContent += subtitleText.charAt(charIndex);
            charIndex++;
            setTimeout(typeSubtitle, 40); // Adjust typing speed here
        }
    }
    // Start typing after a short delay
    setTimeout(typeSubtitle, 500);

    // --- Mobile Menu Toggle ---
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // --- Close Mobile Menu on Link Click ---
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // --- Active nav link based on scroll position ---
    const navLinks = document.querySelectorAll('.nav-link'); // Select all nav links (mobile and desktop)
    const sections = document.querySelectorAll('section[id]');

    if (navLinks.length > 0 && sections.length > 0) {
        function highlightNavigation() {
            let scrollPosition = window.scrollY;

            // Find the current section
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100; // Offset for header
                const sectionBottom = sectionTop + section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    // Remove active class from all links
                    navLinks.forEach(link => {
                        link.classList.remove('text-indigo-400', 'font-semibold');
                    });

                    // Add active class to corresponding nav link
                    const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                    if (activeLink) {
                        activeLink.classList.add('text-indigo-400', 'font-semibold');
                    }
                }
            });
        }

        // Initial highlight
        highlightNavigation();
        
        // Update on scroll
        window.addEventListener('scroll', highlightNavigation);
    }

    // --- Animate elements on scroll ---
    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    
    if (elementsToAnimate.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target); // Optional: only animate once
                }
            });
        }, {
            threshold: 0.1 // Trigger when 10% of the element is visible
        });

        // Observe all elements with the 'animate-on-scroll' class
        elementsToAnimate.forEach(el => {
            observer.observe(el);
        });
    }
});