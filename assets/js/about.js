/**
 * PUST ICE Department - About Page JavaScript
 * Handles UI interactions: Navbar scroll effect, Mobile menu close, Scroll Reveal Animations.
 */

document.addEventListener('DOMContentLoaded', function () {

    // =========================================
    // 1. Sticky Navbar Scroll Effect
    // =========================================
    const navbar = document.getElementById('mainNavbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // =========================================
    // 2. Close Mobile Navbar on Link Click
    // =========================================
    const navbarCollapse = document.getElementById('navbarNav');
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });

    // =========================================
    // 3. Scroll Reveal Animation (Intersection Observer)
    // =========================================
    const revealSections = document.querySelectorAll('.reveal-section');

    // Check if user prefers reduced motion to respect accessibility settings
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && revealSections.length > 0) {

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                // If the section is in view, add the 'revealed' class
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Optional: Stop observing once revealed to save resources
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15 // Trigger when 15% of the element is visible
        });

        // Observe each section
        revealSections.forEach(section => {
            revealObserver.observe(section);
        });

    } else {
        // If reduced motion is preferred, show everything immediately without animation
        revealSections.forEach(section => {
            section.style.opacity = '1';
            section.style.transform = 'none';
            section.style.transition = 'none';
        });
    }

});