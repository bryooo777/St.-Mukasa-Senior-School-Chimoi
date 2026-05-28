// This document.addEventListener("DOMContentLoaded", initSite);

function initSite() {
    updateYear();
    initMobileNavigation();
    initContactForm();
    initScrollSpy();
}

function updateYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

function initMobileNavigation() {
    const navToggle = document.getElementById("nav-toggle");
    const siteNav = document.getElementById("site-nav");

    if (!navToggle || !siteNav) {
        return;
    }

    navToggle.addEventListener("click", () => {
        siteNav.classList.toggle("open");
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            siteNav.classList.remove("open");
        }
    });

    siteNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            siteNav.classList.remove("open");
        });
    });
}

function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");

    if (!form || !status) {
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const data = new FormData(form);
        const name = data.get("name")?.toString().trim();
        const email = data.get("email")?.toString().trim();
        const message = data.get("message")?.toString().trim();

        if (!name || !email || !message) {
            setFormStatus(status, "Please complete every field before sending.", "error");
            return;
        }

        if (!isValidEmail(email)) {
            setFormStatus(status, "Please enter a valid email address.", "error");
            return;
        }

        const submitButton = form.querySelector('button[type="submit"]');
        if (submitButton) {
            submitButton.disabled = true;
        }

        setFormStatus(status, "Sending message…", "pending");

        window.setTimeout(() => {
            form.reset();
            setFormStatus(status, "Thanks! Your message has been sent.", "success");
            if (submitButton) {
                submitButton.disabled = false;
            }
        }, 800);
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setFormStatus(statusElement, message, state) {
    statusElement.textContent = message;
    statusElement.className = `form-status ${state}`;
}

function initScrollSpy() {
    const navLinks = document.querySelectorAll(".site-nav a");
    const sections = Array.from(navLinks)
        .map((link) => document.querySelector(link.hash))
        .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                const targetLink = document.querySelector(`.site-nav a[href="#${entry.target.id}"]`);
                if (!targetLink) {
                    return;
                }

                if (entry.isIntersecting) {
                    navLinks.forEach((link) => link.classList.remove("active"));
                    targetLink.classList.add("active");
                    targetLink.setAttribute("aria-current", "page");
                } else {
                    targetLink.removeAttribute("aria-current");
                }
            });
        },
        {
            rootMargin: "-20% 0px -55% 0px",
            threshold: 0.25,
        }
    );

    sections.forEach((section) => observer.observe(section));
}