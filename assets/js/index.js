(function() {
            'use strict';

            // ---- Navbar scroll effect ----
            const navbar = document.getElementById('navbar');
            let lastScroll = 0;

            window.addEventListener('scroll', function() {
                const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
                if (currentScroll > 60) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                lastScroll = currentScroll;
            });

            // ---- Mobile hamburger toggle ----
            const hamburger = document.getElementById('hamburger');
            const navLinks = document.getElementById('navLinks');

            function toggleMenu() {
                hamburger.classList.toggle('active');
                navLinks.classList.toggle('open');
                document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
            }

            hamburger.addEventListener('click', toggleMenu);
            hamburger.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleMenu();
                }
            });

            // Close menu when a link is clicked
            document.querySelectorAll('.nav-links a').forEach(function(link) {
                link.addEventListener('click', function() {
                    if (navLinks.classList.contains('open')) {
                        hamburger.classList.remove('active');
                        navLinks.classList.remove('open');
                        document.body.style.overflow = '';
                    }
                });
            });

            // ---- Fade-up scroll animation (Intersection Observer) ----
            const fadeElements = document.querySelectorAll('.fade-up');

            if ('IntersectionObserver' in window) {
                const observer = new IntersectionObserver(function(entries) {
                    entries.forEach(function(entry) {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                        }
                    });
                }, {
                    threshold: 0.12,
                    rootMargin: '0px 0px -40px 0px'
                });

                fadeElements.forEach(function(el) {
                    observer.observe(el);
                });

                // Also observe category cards that might be added dynamically
                document.querySelectorAll('.category-card').forEach(function(card) {
                    observer.observe(card);
                });
            } else {
                // Fallback: show all immediately
                fadeElements.forEach(function(el) {
                    el.classList.add('visible');
                });
            }

            // ---- Smooth anchor scroll for internal links (if any) ----
            document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
                anchor.addEventListener('click', function(e) {
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    const target = document.querySelector(targetId);
                    if (target) {
                        e.preventDefault();
                        const offsetTop = target.getBoundingClientRect().top + window.pageYOffset -
                        80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // ---- Console greeting ----
            console.log('✨ InterioLux — Design Your Dream Space');
            console.log('📐 Crafted with care and attention to detail.');

        })();