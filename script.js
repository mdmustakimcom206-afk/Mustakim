
/* =====================================================
   MUSTAKIM - PREMIUM PERSONAL PORTFOLIO
   WEB STORE
   Complete Working JavaScript
   ===================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    /* ================================================
       01. SELECT ELEMENTS
    ================================================ */

    const get = (id) => document.getElementById(id);

    const loader = get("loader");
    const header = get("header");
    const menuToggle = get("menuToggle");
    const navigation = get("navigation");
    const languageToggle = get("languageToggle");
    const themeToggle = get("themeToggle");
    const scrollProgress = get("scrollProgress");
    const backToTop = get("backToTop");
    const typingText = get("typingText");
    const contactForm = get("contactForm");


    /* ================================================
       02. PAGE LOADER
    ================================================ */

    function hideLoader() {

        if (!loader) return;

        loader.classList.add("loaded");
        loader.classList.add("hidden");

        setTimeout(function () {
            loader.style.display = "none";
        }, 800);

    }

    window.addEventListener("load", hideLoader);

    if (document.readyState === "complete") {
        hideLoader();
    }


    /* ================================================
       03. MOBILE NAVIGATION
    ================================================ */

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        document.querySelectorAll(".nav-link").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

        document.addEventListener("click", function (event) {

            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navigation.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

            }

        });

    }


    /* ================================================
       04. DARK AND LIGHT MODE
    ================================================ */

    const root = document.documentElement;

    function getSavedTheme() {

        try {
            return localStorage.getItem("mustakim-theme");
        } catch (error) {
            return null;
        }

    }

    function saveTheme(theme) {

        try {
            localStorage.setItem("mustakim-theme", theme);
        } catch (error) {
            console.warn("Theme storage unavailable.");
        }

    }

    function applyTheme(theme) {

        root.setAttribute("data-theme", theme);

        if (themeToggle) {

            themeToggle.innerHTML =
                theme === "dark"
                    ? '<i class="fa-solid fa-sun"></i>'
                    : '<i class="fa-regular fa-moon"></i>';

        }

        saveTheme(theme);

    }

    const savedTheme = getSavedTheme();

    applyTheme(savedTheme === "dark" ? "dark" : "light");

    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            const currentTheme =
                root.getAttribute("data-theme");

            applyTheme(
                currentTheme === "dark" ? "light" : "dark"
            );

        });

    }


    /* ================================================
       05. BANGLA / ENGLISH LANGUAGE
    ================================================ */

    let currentLanguage = "en";

    try {

        const savedLanguage =
            localStorage.getItem("mustakim-language");

        if (savedLanguage === "bn" || savedLanguage === "en") {
            currentLanguage = savedLanguage;
        }

    } catch (error) {
        console.warn("Language storage unavailable.");
    }

    function changeLanguage(language) {

        currentLanguage = language;

        document.documentElement.lang = language;

        // Change all bilingual text

        document.querySelectorAll("[data-en][data-bn]")
            .forEach(function (element) {

                const text = element.getAttribute(
                    "data-" + language
                );

                if (text !== null) {
                    element.textContent = text;
                }

            });

        // Change placeholders

        document.querySelectorAll(
            "[data-en-placeholder][data-bn-placeholder]"
        ).forEach(function (element) {

            const placeholder =
                language === "bn"
                    ? element.dataset.bnPlaceholder
                    : element.dataset.enPlaceholder;

            element.placeholder = placeholder;

        });

        // Update language button

        if (languageToggle) {

            languageToggle.textContent =
                language === "en" ? "বাংলা" : "English";

        }

        try {
            localStorage.setItem("mustakim-language", language);
        } catch (error) {
            console.warn("Unable to save language.");
        }

    }

    changeLanguage(currentLanguage);

    if (languageToggle) {

        languageToggle.addEventListener("click", function () {

            changeLanguage(
                currentLanguage === "en" ? "bn" : "en"
            );

        });

    }


    /* ================================================
       06. TYPING ANIMATION
    ================================================ */

    if (typingText) {

        const words = [
            "Websites",
            "Digital Experiences",
            "Creative Designs",
            "Web Solutions",
            "Modern Interfaces"
        ];

        let wordIndex = 0;
        let letterIndex = 0;
        let deleting = false;

        function typeWriter() {

            const currentWord = words[wordIndex];

            if (!deleting) {

                typingText.textContent =
                    currentWord.substring(0, letterIndex + 1);

                letterIndex++;

                if (letterIndex === currentWord.length) {

                    deleting = true;

                    setTimeout(typeWriter, 1600);

                    return;

                }

            } else {

                typingText.textContent =
                    currentWord.substring(0, letterIndex - 1);

                letterIndex--;

                if (letterIndex === 0) {

                    deleting = false;

                    wordIndex = (wordIndex + 1) % words.length;

                }

            }

            setTimeout(
                typeWriter,
                deleting ? 45 : 85
            );

        }

        typeWriter();

    }


    /* ================================================
       07. SCROLL REVEAL ANIMATION
    ================================================ */

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-delay, .reveal-left, .reveal-right"
    );

    const prefersReducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {

        revealElements.forEach(function (element) {
            element.classList.add("visible", "active");
        });

    } else if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");
                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.10,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible", "active");
        });

    }


    /* ================================================
       08. STAGGERED ANIMATION
    ================================================ */

    const animatedGroups = [
        ".about-grid",
        ".skills-grid",
        ".services-grid",
        ".website-grid",
        ".website-tags"
    ];

    animatedGroups.forEach(function (selector) {

        document.querySelectorAll(selector).forEach(function (group) {

            const children = group.children;

            Array.from(children).forEach(function (child, index) {

                child.style.transitionDelay =
                    (index % 8) * 80 + "ms";

            });

        });

    });


    /* ================================================
       09. SCROLL PROGRESS BAR
    ================================================ */

    function updateProgress() {

        if (!scrollProgress) return;

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

        scrollProgress.style.width =
            Math.min(percentage, 100) + "%";

    }


    /* ================================================
       10. HEADER SCROLL EFFECT
    ================================================ */

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    }


    /* ================================================
       11. BACK TO TOP BUTTON
    ================================================ */

    function updateBackToTop() {

        if (!backToTop) return;

        backToTop.classList.toggle(
            "show",
            window.scrollY > 450
        );

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 450
        );

    }

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* ================================================
       12. OPTIMIZED SCROLL EVENT
    ================================================ */

    let scrollRunning = false;

    window.addEventListener("scroll", function () {

        if (scrollRunning) return;

        scrollRunning = true;

        requestAnimationFrame(function () {

            updateProgress();
            updateHeader();
            updateBackToTop();

            scrollRunning = false;

        });

    }, { passive: true });

    updateProgress();
    updateHeader();
    updateBackToTop();


    /* ================================================
       13. ACTIVE NAVIGATION ON SCROLL
    ================================================ */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navLinks = document.querySelectorAll(
        ".nav-link[href^='#']"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    navLinks.forEach(function (link) {

                        const active =
                            link.getAttribute("href") ===
                            "#" + entry.target.id;

                        link.classList.toggle("active", active);

                    });

                });

            },
            {
                threshold: 0.25,
                rootMargin: "-80px 0px -45% 0px"
            }
        );

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });

    }


    /* ================================================
       14. SMOOTH SCROLLING
    ================================================ */

    document.querySelectorAll('a[href^="#"]').forEach(
        function (link) {

            link.addEventListener("click", function (event) {

                const targetId =
                    link.getAttribute("href");

                if (!targetId || targetId === "#") return;

                const target =
                    document.querySelector(targetId);

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({
                    behavior: prefersReducedMotion
                        ? "auto"
                        : "smooth",
                    block: "start"
                });

            });

        }
    );


    /* ================================================
       15. CONTACT FORM - EMAIL
    ================================================ */

   
/* ================================================
   15. PREMIUM WHATSAPP CONTACT FORM
================================================ */

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = get("name");
        const email = get("email");
        const subject = get("subject");
        const message = get("message");

        if (!name || !email || !subject || !message) {
            alert("Contact form fields are missing.");
            return;
        }

        const nameValue = name.value.trim();
        const emailValue = email.value.trim();
        const subjectValue = subject.value.trim();
        const messageValue = message.value.trim();

        if (!nameValue || !emailValue || !subjectValue || !messageValue) {
            alert(
                currentLanguage === "bn"
                    ? "অনুগ্রহ করে সব তথ্য পূরণ করুন।"
                    : "Please fill in all fields."
            );
            return;
        }

        if (!email.checkValidity()) {
            alert(
                currentLanguage === "bn"
                    ? "সঠিক ইমেইল ঠিকানা দিন।"
                    : "Please enter a valid email address."
            );
            email.focus();
            return;
        }

        // Your WhatsApp number
        const receiver = "8801756938377";

        // Premium formatted message
        const whatsappMessage =
`🌐 NEW WEBSITE INQUIRY
━━━━━━━━━━━━━━━━━━

👤 Name: ${nameValue}
📧 Email: ${emailValue}

📌 Subject:
${subjectValue}

💬 Message:
${messageValue}

━━━━━━━━━━━━━━━━━━
Sent from Mustakim Web Store`;

        const whatsappURL =
            "https://wa.me/" + receiver +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");

    });

}


    /* ================================================
       16. PROJECT CARD MOUSE EFFECT
    ================================================ */

    const hoverCards = document.querySelectorAll(
        ".website-card, .service-card, .about-card, .skill-item"
    );

    if (window.matchMedia("(hover: hover)").matches) {

        hoverCards.forEach(function (card) {

            card.addEventListener("mousemove", function (event) {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                card.style.setProperty("--mouse-x", x + "px");
                card.style.setProperty("--mouse-y", y + "px");

            });

        });

    }


    /* ================================================
       17. CONTACT BUTTON LOADING
    ================================================ */

    const submitButton =
        contactForm?.querySelector('button[type="submit"]');

    if (submitButton) {

        submitButton.addEventListener("mouseenter", function () {
            submitButton.classList.add("hovered");
        });

        submitButton.addEventListener("mouseleave", function () {
            submitButton.classList.remove("hovered");
        });

    }


    /* ================================================
       18. CURRENT YEAR
    ================================================ */

    const yearElement = get("year");

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }


    /* ================================================
       19. IMAGE LOADING
    ================================================ */

    document.querySelectorAll("img").forEach(function (image) {

        image.addEventListener("error", function () {

            image.classList.add("image-failed");

        });

        image.addEventListener("load", function () {

            image.classList.add("image-loaded");

        });

    });


    /* ================================================
       20. KEYBOARD ACCESSIBILITY
    ================================================ */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            if (navigation && menuToggle) {

                navigation.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

                menuToggle.setAttribute("aria-expanded", "false");

            }

        }

    });


    /* ================================================
       21. INITIALIZE WEBSITE
    ================================================ */

    console.log(
        "%c MUSTAKIM ",
        "background:#0b8f70;color:white;padding:12px 20px;font-size:22px;font-weight:bold;border-radius:8px;"
    );

    console.log(
        "%c Premium Personal Website Loaded Successfully!",
        "color:#0b8f70;font-size:14px;font-weight:bold;"
    );

});
