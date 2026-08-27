(function() {
            'use strict';

            // ---- Design Data ----
            const designData = [{
                id: 1,
                name: 'Crystal Chandelier Dining',
                description: 'Elegant dining space with a stunning crystal chandelier, marble table, and velvet seating.',
                category: 'dining',
                image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80',
                tag: 'Dining'
            }, {
                id: 2,
                name: 'Modern Banquet Hall',
                description: 'Contemporary dining with a long banquet table, sculptural lighting, and artful decor.',
                category: 'dining',
                image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&q=80',
                tag: 'Dining'
            }, {
                id: 3,
                name: 'Warm Rustic Dining',
                description: 'Inviting farmhouse-style dining with reclaimed wood, warm tones, and cozy ambiance.',
                category: 'dining',
                image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
                tag: 'Dining'
            }, {
                id: 4,
                name: 'Minimalist Dining Nook',
                description: 'Compact yet stylish dining area with clean lines, neutral palette, and natural light.',
                category: 'dining',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Dining'
            }, {
                id: 5,
                name: 'Sculptural Foyer',
                description: 'Modern entrance with a sculptural console table, statement mirror, and artful lighting.',
                category: 'foyer',
                image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80',
                tag: 'Foyer'
            }, {
                id: 6,
                name: 'Minimalist Entryway',
                description: 'Clean and serene foyer with a floating shelf, monochrome palette, and soft textures.',
                category: 'foyer',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Foyer'
            }, {
                id: 7,
                name: 'Art Lover\'s Foyer',
                description: 'Gallery-style entrance featuring curated artwork, dramatic lighting, and sleek furniture.',
                category: 'foyer',
                image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=600&q=80',
                tag: 'Foyer'
            }, {
                id: 8,
                name: 'Urban Loft Entrance',
                description: 'Industrial-chic foyer with exposed brick, metal accents, and a bold color statement.',
                category: 'foyer',
                image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
                tag: 'Foyer'
            }, {
                id: 9,
                name: 'Opulent Grand Entrance',
                description: 'Luxurious foyer with marble flooring, gilded mirrors, and a magnificent chandelier.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 10,
                name: 'Palace Style Entry',
                description: 'Regal entrance with ornate details, velvet drapes, and antique furnishings.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 11,
                name: 'Contemporary Luxury Foyer',
                description: 'Modern luxury entrance with a dramatic staircase, art installations, and premium finishes.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 12,
                name: 'Gilded Mirror Gallery',
                description: 'Elegant entrance lined with gilded mirrors, marble consoles, and soft ambient lighting.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80',
                tag: 'Luxury'
            }, {
                id: 13,
                name: 'Classic Heritage Dining',
                description: 'Timeless dining room with rich wood paneling, a grand table, and crystal stemware.',
                category: 'traditional',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Traditional'
            }, {
                id: 14,
                name: 'Victorian Elegance',
                description: 'Traditional dining with ornate moldings, a fireplace, and period-appropriate furnishings.',
                category: 'traditional',
                image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80',
                tag: 'Traditional'
            }, {
                id: 15,
                name: 'Colonial Revival',
                description: 'Classic American dining with mahogany furniture, floral patterns, and warm heritage tones.',
                category: 'traditional',
                image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
                tag: 'Traditional'
            }, {
                id: 16,
                name: 'Old World Charm',
                description: 'Traditional European dining with a rustic table, wrought iron details, and old-world allure.',
                category: 'traditional',
                image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
                tag: 'Traditional'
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

                // ---- View button events ----
                container.querySelectorAll('.view-btn').forEach(btn => {
                    btn.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const name = this.dataset.name;
                        const id = this.dataset.id;
                        showToast(`🍽️ "${name}" — Design details loaded! (ID: ${id})`);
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
                        showToast(`🏛️ ${name} — Explore this design further`);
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
            renderCards('dining', 'diningGrid');
            renderCards('foyer', 'foyerGrid');
            renderCards('luxury', 'luxuryGrid');
            renderCards('traditional', 'traditionalGrid');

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

            console.log('🍽️ InterioLux — Dining & Foyer Collection');
            console.log(`🏛️ ${designData.length} designs loaded across 4 categories.`);

        })();