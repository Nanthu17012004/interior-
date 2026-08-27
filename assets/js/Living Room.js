 (function() {
            'use strict';

            // ---- Design Data ----
            const designData = [{
                id: 1,
                name: 'Nordic Light',
                description: 'Scandinavian-inspired living with warm woods, soft textiles, and natural light.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Modern'
            }, {
                id: 2,
                name: 'Urban Retreat',
                description: 'Contemporary city living with clean lines, neutral tones, and statement art.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
                tag: 'Modern'
            }, {
                id: 3,
                name: 'Zen Haven',
                description: 'Minimalist modern design with organic materials, soft curves, and calming energy.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=600&q=80',
                tag: 'Modern'
            }, {
                id: 4,
                name: 'Architectural Edge',
                description: 'Bold modern interiors with geometric forms, monochrome palette, and dramatic lighting.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80',
                tag: 'Modern'
            }, {
                id: 5,
                name: 'Opulent Grandeur',
                description: 'Luxurious living with marble accents, crystal chandeliers, and sumptuous fabrics.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 6,
                name: 'Gilded Elegance',
                description: 'Gold-leaf details, velvet upholstery, and curated antiques define this lavish space.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 7,
                name: 'Modern Aristocrat',
                description: 'A sophisticated blend of classic luxury and contemporary design sensibility.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 8,
                name: 'Palace Inspired',
                description: 'Regal living with ornate moldings, silk drapery, and timeless European elegance.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 9,
                name: 'Pure Simplicity',
                description: 'Less is more — clean lines, uncluttered surfaces, and a soothing monochrome palette.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
                tag: 'Minimal'
            }, {
                id: 10,
                name: 'Wabi-Sabi',
                description: 'Imperfect beauty embraced through natural textures, earthy tones, and handcrafted pieces.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80',
                tag: 'Minimal'
            }, {
                id: 11,
                name: 'Sculptural Form',
                description: 'Minimalist design where furniture becomes art, with a focus on shape and material.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80',
                tag: 'Minimal'
            }, {
                id: 12,
                name: 'Quiet Luxury',
                description: 'Understated minimalism with premium materials, soft textures, and warm neutrals.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Minimal'
            }, {
                id: 13,
                name: 'Timeless Tradition',
                description: 'Classic design with rich wood paneling, tufted sofas, and heritage craftsmanship.',
                category: 'classic',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Classic'
            }, {
                id: 14,
                name: 'English Manor',
                description: 'Traditional elegance with Chesterfield sofas, tartan patterns, and antique accents.',
                category: 'classic',
                image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80',
                tag: 'Classic'
            }, {
                id: 15,
                name: 'Neoclassical Revival',
                description: 'Symmetrical layouts, refined details, and a sophisticated palette of ivory and gold.',
                category: 'classic',
                image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80',
                tag: 'Classic'
            }, {
                id: 16,
                name: 'Heritage Collection',
                description: 'Classic design reimagined with a modern touch — honoring tradition with fresh perspective.',
                category: 'classic',
                image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
                tag: 'Classic'
            }];

            // ---- Render Cards ----
            function renderCards(category, containerId) {
                const container = document.getElementById(containerId);
                if (!container) return;

                const items = designData.filter(d => d.category === category);

                let html = '';
                items.forEach((item, index) => {
                    const delayClass = `delay-${(index % 4) + 1}`;
                    html += `
                        <div class="design-card fade-up ${delayClass}" data-id="${item.id}">
                            <div class="card-img">
                                <img src="${item.image}" alt="${item.name}" loading="lazy" />
                                <span class="card-badge">${item.tag}</span>
                                <div class="card-overlay">
                                    <span class="quick-view"><i class="fas fa-eye"></i> Quick View</span>
                                </div>
                            </div>
                            <div class="card-body">
                                <h4 class="design-name">${item.name}</h4>
                                <p class="design-desc">${item.description}</p>
                                <div class="card-footer">
                                    <span class="design-tag"><i class="fas fa-tag"></i> ${item.tag}</span>
                                    <button class="view-btn" data-id="${item.id}" data-name="${item.name}">
                                        View Design <i class="fas fa-arrow-right"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                });

                container.innerHTML = html;

                // ---- Attach view button events ----
                container.querySelectorAll('.view-btn').forEach(btn => {
                    btn.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const name = this.dataset.name;
                        const id = this.dataset.id;
                        showToast(`✨ "${name}" — Design details loaded successfully! (ID: ${id})`);
                    });
                });

                // ---- Quick view overlay ----
                container.querySelectorAll('.quick-view').forEach(el => {
                    el.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const card = this.closest('.design-card');
                        const name = card.querySelector('.design-name').textContent;
                        const desc = card.querySelector('.design-desc').textContent;
                        showToast(`📐 ${name}: ${desc.substring(0, 60)}...`);
                    });
                });

                // ---- Card click for more info ----
                container.querySelectorAll('.design-card').forEach(card => {
                    card.addEventListener('click', function() {
                        const name = this.querySelector('.design-name').textContent;
                        const desc = this.querySelector('.design-desc').textContent;
                        showToast(`🏠 ${name} — ${desc.substring(0, 50)}...`);
                    });
                });
            }

            // ---- Toast System ----
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toastMessage');
            const toastClose = document.getElementById('toastClose');
            let toastTimeout = null;

            function showToast(message) {
                toastMessage.textContent = message;
                toast.classList.add('show');
                clearTimeout(toastTimeout);
                toastTimeout = setTimeout(() => {
                    toast.classList.remove('show');
                }, 4000);
            }

            toastClose.addEventListener('click', function() {
                toast.classList.remove('show');
                clearTimeout(toastTimeout);
            });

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
                if (currentScroll > 20) {
                    navbar.style.background = 'rgba(26, 26, 26, 0.97)';
                } else {
                    navbar.style.background = 'rgba(26, 26, 26, 0.95)';
                }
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

                // Also observe cards added dynamically
                const cardObserver = new MutationObserver(function() {
                    document.querySelectorAll('.design-card.fade-up:not(.visible)').forEach(function(card) {
                        observer.observe(card);
                    });
                });
                cardObserver.observe(document.body, { childList: true, subtree: true });
            } else {
                fadeElements.forEach(function(el) {
                    el.classList.add('visible');
                });
            }

            // ---- Render all categories ----
            renderCards('modern', 'modernGrid');
            renderCards('luxury', 'luxuryGrid');
            renderCards('minimal', 'minimalGrid');
            renderCards('classic', 'classicGrid');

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

            console.log('🛋️ InterioLux — Living Room Collection');
            console.log(`📐 ${designData.length} living room designs loaded across 4 categories.`);

        })();