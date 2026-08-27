   (function() {
            'use strict';

            // ---- Design Data ----
            const designData = [{
                id: 1,
                name: 'Smart Modular Cube',
                description: 'Versatile modular kitchen with smart storage, integrated appliances, and a sleek island.',
                category: 'modular',
                image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=600&q=80',
                tag: 'Modular'
            }, {
                id: 2,
                name: 'Modular Minimal',
                description: 'Clean modular design with handleless cabinets, soft-close drawers, and a functional layout.',
                category: 'modular',
                image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
                tag: 'Modular'
            }, {
                id: 3,
                name: 'Modular Urban Loft',
                description: 'Industrial modular kitchen with exposed shelving, concrete finishes, and modern appliances.',
                category: 'modular',
                image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
                tag: 'Modular'
            }, {
                id: 4,
                name: 'Modular Classic White',
                description: 'Timeless modular kitchen with shaker-style cabinets, marble backsplash, and warm lighting.',
                category: 'modular',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Modular'
            }, {
                id: 5,
                name: 'Contemporary Modern',
                description: 'Sleek modern kitchen with flat-panel cabinets, integrated handles, and a waterfall island.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=600&q=80',
                tag: 'Modern'
            }, {
                id: 6,
                name: 'Industrial Modern',
                description: 'Modern kitchen with exposed brick, metal accents, open shelving, and statement lighting.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Modern'
            }, {
                id: 7,
                name: 'Scandinavian Modern',
                description: 'Light and airy modern kitchen with wood tones, white cabinetry, and minimalist styling.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=600&q=80',
                tag: 'Modern'
            }, {
                id: 8,
                name: 'Modern Monochrome',
                description: 'Bold modern kitchen with black and white contrast, geometric patterns, and statement fixtures.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
                tag: 'Modern'
            }, {
                id: 9,
                name: 'Opulent Luxury Kitchen',
                description: 'Luxurious kitchen with marble countertops, gold accents, custom cabinetry, and premium appliances.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 10,
                name: 'Gilded Gourmet',
                description: 'High-end luxury kitchen with a grand island, crystal lighting, and bespoke finishes.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 11,
                name: 'Modern Luxury',
                description: 'Contemporary luxury kitchen with seamless design, integrated technology, and exquisite materials.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 12,
                name: 'Palace Kitchen',
                description: 'Regal luxury kitchen with ornate detailing, marble flooring, and a statement chandelier.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 13,
                name: 'Pure Minimal',
                description: 'Ultra-minimal kitchen with handleless cabinets, concealed storage, and a serene color palette.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Minimal'
            }, {
                id: 14,
                name: 'Wabi-Sabi Kitchen',
                description: 'Minimal kitchen embracing natural imperfections with raw wood, stone, and organic textures.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=600&q=80',
                tag: 'Minimal'
            }, {
                id: 15,
                name: 'Minimalist Monochrome',
                description: 'Stripped-back minimalist kitchen with black and white finishes and essential functionality.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Minimal'
            }, {
                id: 16,
                name: 'Nordic Minimal',
                description: 'Scandinavian-inspired minimal kitchen with light wood, soft tones, and clean lines.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
                tag: 'Minimal'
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
                                        View Details <i class="fas fa-arrow-right"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                });

                container.innerHTML = html;

                // ---- View button events ----
                container.querySelectorAll('.view-btn').forEach(btn => {
                    btn.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const name = this.dataset.name;
                        const id = this.dataset.id;
                        showToast(`🍳 "${name}" — Kitchen design details loaded! (ID: ${id})`);
                    });
                });

                // ---- Quick view ----
                container.querySelectorAll('.quick-view').forEach(el => {
                    el.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const card = this.closest('.design-card');
                        const name = card.querySelector('.design-name').textContent;
                        showToast(`👁️ Quick view: ${name}`);
                    });
                });

                // ---- Card click ----
                container.querySelectorAll('.design-card').forEach(card => {
                    card.addEventListener('click', function() {
                        const name = this.querySelector('.design-name').textContent;
                        showToast(`🍽️ ${name} — Explore this kitchen design`);
                    });
                });
            }

            // ---- Toast ----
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

            // ---- Hamburger ----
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

            // ---- Navbar scroll ----
            const navbar = document.getElementById('navbar');
            window.addEventListener('scroll', function() {
                const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
                navbar.style.background = currentScroll > 20 ? 'rgba(26, 26, 26, 0.97)' : 'rgba(26, 26, 26, 0.95)';
            });

            // ---- Intersection Observer ----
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

            // ---- Render all ----
            renderCards('modular', 'modularGrid');
            renderCards('modern', 'modernGrid');
            renderCards('luxury', 'luxuryGrid');
            renderCards('minimal', 'minimalGrid');

            // ---- Smooth scroll ----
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

            console.log('🍳 InterioLux — Kitchen Collection');
            console.log(`🔪 ${designData.length} kitchen designs loaded across 4 categories.`);

        })();