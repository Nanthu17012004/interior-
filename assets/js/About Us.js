 (function() {
            'use strict';

            // ---- Hamburger Menu ----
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

            document.querySelectorAll('.nav-links a').forEach(function(link) {
                link.addEventListener('click', function() {
                    if (navLinks.classList.contains('open')) {
                        hamburger.classList.remove('active');
                        navLinks.classList.remove('open');
                        document.body.style.overflow = '';
                    }
                });
            });

            // ---- Navbar scroll effect ----
            const navbar = document.getElementById('navbar');
            window.addEventListener('scroll', function() {
                const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
                navbar.style.background = currentScroll > 20 ? 'rgba(26, 26, 26, 0.97)' : 'rgba(26, 26, 26, 0.95)';
            });

            // ---- Intersection Observer for fade-up ----
            const fadeElements = document.querySelectorAll('.fade-up');

            if ('IntersectionObserver' in window) {
                const observer = new IntersectionObserver(function(entries) {
                    entries.forEach(function(entry) {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                        }
                    });
                }, {
                    threshold: 0.1,
                    rootMargin: '0px 0px -30px 0px'
                });

                fadeElements.forEach(function(el) {
                    observer.observe(el);
                });

                // Also observe any dynamically added elements
                const mutationObserver = new MutationObserver(function() {
                    document.querySelectorAll('.fade-up:not(.visible)').forEach(function(el) {
                        observer.observe(el);
                    });
                });
                mutationObserver.observe(document.body, { childList: true, subtree: true });
            } else {
                // Fallback
                fadeElements.forEach(function(el) {
                    el.classList.add('visible');
                });
            }

            // ---- Smooth scroll for anchor links ----
            document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
                anchor.addEventListener('click', function(e) {
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    const target = document.querySelector(targetId);
                    if (target) {
                        e.preventDefault();
                        const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // ---- Counter animation for stats ----
            function animateCounters() {
                const stats = document.querySelectorAll('.about-stats .stat .number');
                stats.forEach(stat => {
                    const text = stat.textContent;
                    const number = parseInt(text.replace(/[^0-9]/g, ''));
                    if (isNaN(number)) return;

                    const suffix = text.replace(/[0-9]/g, '');
                    let current = 0;
                    const increment = Math.ceil(number / 60);
                    const target = number;

                    const counter = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(counter);
                        }
                        stat.textContent = current + suffix;
                    }, 20);
                });
            }

            // Trigger counter animation when stats are visible
            if ('IntersectionObserver' in window) {
                const statsSection = document.querySelector('.about-stats');
                if (statsSection) {
                    const statsObserver = new IntersectionObserver(function(entries) {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                animateCounters();
                                statsObserver.disconnect();
                            }
                        });
                    }, { threshold: 0.3 });
                    statsObserver.observe(statsSection);
                }
            } else {
                animateCounters();
            }

            console.log('🏢 InterioLux — About Us');
            console.log('✨ Crafting dream spaces since 2012.');

        })();