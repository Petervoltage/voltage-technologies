/* =====================================================
   VOLTAGE TECHNOLOGIES
   Main JavaScript File
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. SELECT WEBSITE ELEMENTS
    ========================================= */

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");
    const header = document.querySelector(".site-header");

    const navLinks = document.querySelectorAll(".nav-link");

    const heroNote = document.querySelector(".hero-note p");

    const serviceCards = document.querySelectorAll(".service-card");

    const sections = document.querySelectorAll("main section[id]");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =========================================
       2. MOBILE NAVIGATION
    ========================================= */

    function openMenu() {

        if (!navigation || !menuToggle) return;

        navigation.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");

    }


    function closeMenu() {

        if (!navigation || !menuToggle) return;

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }


    if (menuToggle && navigation) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {

            const menuIsOpen = navigation.classList.contains("active");

            if (menuIsOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        // Close menu after selecting a navigation link.

        navLinks.forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        // Close menu when clicking outside it.

        document.addEventListener("click", event => {

            const clickedInsideMenu = navigation.contains(event.target);

            const clickedMenuButton = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedMenuButton) {
                closeMenu();
            }

        });


        // Close menu using the Escape key.

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
                menuToggle.focus();
            }

        });

    }


    /* =========================================
       3. AUTOMATIC COPYRIGHT YEAR
    ========================================= */

    const currentYear = document.querySelector("#current-year");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* =========================================
       4. SCROLL PROGRESS INDICATOR
    ========================================= */

    const progressBar = document.createElement("div");

    progressBar.className = "scroll-progress";

    progressBar.setAttribute("aria-hidden", "true");

    document.body.appendChild(progressBar);


    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const pageHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        let progress = 0;

        if (pageHeight > 0) {

            progress = (scrollTop / pageHeight) * 100;

        }

        progressBar.style.width = `${Math.min(progress, 100)}%`;

    }


    /* =========================================
       5. HEADER SCROLL EFFECT
    ========================================= */

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }


    /* =========================================
       6. BACK TO TOP BUTTON
    ========================================= */

    const backToTop = document.createElement("button");

    backToTop.className = "back-to-top";

    backToTop.type = "button";

    backToTop.innerHTML = "&#8593;";

    backToTop.setAttribute("aria-label", "Back to top");

    backToTop.setAttribute("title", "Back to top");

    document.body.appendChild(backToTop);


    function updateBackToTop() {

        if (window.scrollY > 400) {

            backToTop.classList.add("visible");

        } else {

            backToTop.classList.remove("visible");

        }

    }


    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: prefersReducedMotion ? "auto" : "smooth"

        });

    });


    /* =========================================
       7. COMBINED SCROLL EVENT
    ========================================= */

    let scrollScheduled = false;

    function handleScroll() {

        if (scrollScheduled) return;

        scrollScheduled = true;

        window.requestAnimationFrame(() => {

            updateScrollProgress();

            updateHeader();

            updateBackToTop();

            scrollScheduled = false;

        });

    }


    window.addEventListener("scroll", handleScroll, {
        passive: true
    });


    /* =========================================
       8. SCROLL REVEAL ANIMATIONS
    ========================================= */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".service-card, " +
        ".about-content, " +
        ".about-visual, " +
        ".portfolio-card, " +
        ".contact-content, " +
        ".contact-card, " +
        ".founder-image, " +
        ".founder-content"
    );


    if (prefersReducedMotion || !("IntersectionObserver" in window)) {

        revealElements.forEach(element => {

            element.classList.add("revealed");

        });

    } else {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


        revealElements.forEach(element => {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    }


    /* =========================================
       9. ACTIVE NAVIGATION HIGHLIGHTING
    ========================================= */

    if ("IntersectionObserver" in window && sections.length > 0) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const currentSection = entry.target.id;

                        navLinks.forEach(link => {

                            const linkTarget = link.getAttribute("href");

                            if (linkTarget === `#${currentSection}`) {

                                link.classList.add("active");

                            } else {

                                link.classList.remove("active");

                            }

                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );


        sections.forEach(section => {

            sectionObserver.observe(section);

        });

    }


    /* =========================================
       10. INTERACTIVE SERVICE CARDS
    ========================================= */

    serviceCards.forEach(card => {

        card.addEventListener("mousemove", event => {

            const rectangle = card.getBoundingClientRect();

            const mouseX = event.clientX - rectangle.left;

            const mouseY = event.clientY - rectangle.top;

            card.style.setProperty("--mouse-x", `${mouseX}px`);

            card.style.setProperty("--mouse-y", `${mouseY}px`);

        });


        card.addEventListener("mouseleave", () => {

            card.style.removeProperty("--mouse-x");

            card.style.removeProperty("--mouse-y");

        });

    });


    /* =========================================
       11. ROTATING HERO MESSAGES
    ========================================= */

    if (heroNote) {

        const messages = [

            "Building digital experiences that move businesses forward.",

            "Your business deserves a stronger digital presence.",

            "Connecting businesses to the digital world.",

            "Technology designed to help your business grow."

        ];

        let messageIndex = 0;


        if (!prefersReducedMotion) {

            setInterval(() => {

                heroNote.classList.add("message-changing");

                setTimeout(() => {

                    messageIndex =
                        (messageIndex + 1) % messages.length;

                    heroNote.textContent = messages[messageIndex];

                    heroNote.classList.remove("message-changing");

                }, 250);

            }, 4500);

        }

    }


    /* =========================================
       12. RESPONSIVE NAVIGATION
    ========================================= */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            closeMenu();

        }

    });


    /* =========================================
       13. INITIAL PAGE STATE
    ========================================= */

    updateScrollProgress();

    updateHeader();

    updateBackToTop();


    /* =========================================
       14. BRAND CONSOLE MESSAGE
    ========================================= */

    console.log(
        "%c VOLTAGE TECHNOLOGIES ",
        "background: #c69bff; color: #080808; padding: 8px; font-weight: bold;"
    );

    console.log(
        "Connecting Businesses to the Digital World."
    );

});