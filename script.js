
"use strict";

/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
}

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = menuToggle.classList.toggle("active");

        navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    // Close menu after selecting a section
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    // Close menu when clicking outside
    document.addEventListener("click", event => {

        if (
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // Close menu using Escape key
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

}


/* =========================================
   2. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .contact-content, .detail-item"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


/* =========================================
   3. CURRENT YEAR IN FOOTER
========================================= */

const footerYear = document.querySelector(".footer-content > span");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} All rights reserved.`;

}

/* =========================================
   4. BACK TO TOP BUTTON
========================================= */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    function toggleBackToTop() {

        if (window.scrollY > 450) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }

    }

    window.addEventListener("scroll", toggleBackToTop, {
        passive: true
    });

    toggleBackToTop();

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

/* =========================================
   5. ACTIVE NAVIGATION HIGHLIGHT
========================================= */

const sections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #contact"
);

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navigationLinks.forEach(link => {
                        link.classList.remove("active");
                    });

                    const activeLink = document.querySelector(
                        `.nav-links a[href="#${entry.target.id}"]`
                    );

                    if (activeLink) {
                        activeLink.classList.add("active");
                    }

                }

            });

        },
        {
            rootMargin: "-25% 0px -60% 0px"
        }
    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

}

/* =========================================
   6. SCROLL PROGRESS INDICATOR
========================================= */

const scrollProgressBar = document.getElementById(
    "scrollProgressBar"
);

function updateScrollProgress() {

    if (!scrollProgressBar) return;

    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    scrollProgressBar.style.width = `${progress}%`;

}

window.addEventListener("scroll", updateScrollProgress, {
    passive: true
});

window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();


/* =========================================
   7. SHARE PORTFOLIO — SAFE COPY VERSION
========================================= */

const shareButton = document.getElementById("sharePortfolio");

if (shareButton) {

    const shareLabel = shareButton.querySelector("span:first-child");

    let shareTimer;

    shareButton.addEventListener("click", async () => {

        const pageUrl = window.location.href;
        let copied = false;

        try {

            if (window.isSecureContext && navigator.clipboard?.writeText) {

                await navigator.clipboard.writeText(pageUrl);
                copied = true;

            }

        } catch (error) {

            console.warn("Clipboard unavailable:", error);

        }

        if (copied) {

            shareLabel.textContent = "Link Copied!";

        } else {

            window.prompt("Copy your portfolio link:", pageUrl);
            shareLabel.textContent = "Copy Link";

        }

        clearTimeout(shareTimer);

        shareTimer = setTimeout(() => {
            shareLabel.textContent = "Share Portfolio";
        }, 2500);

    });

}
