  (function() {
            'use strict';

            // ---- Design Data ----
            const designData = [{
                id: 1,
                name: 'Serene Master Suite',
                description: 'A tranquil master bedroom with a soft neutral palette, plush bedding, and ambient lighting.',
                category: 'master',
                image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80',
                tag: 'Master',
                features: ['King-size bed', 'Walk-in closet', 'En-suite bathroom', 'Custom headboard'],
                fullDesc: 'This serene master suite features a custom upholstered headboard, luxurious linens, and a calming color palette of warm neutrals. The large windows flood the space with natural light, while the walk-in closet and en-suite bathroom provide ultimate convenience and comfort.'
            }, {
                id: 2,
                name: 'Coastal Master Retreat',
                description: 'Beach-inspired master bedroom with light woods, white linens, and ocean-view accents.',
                category: 'master',
                image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80',
                tag: 'Master',
                features: ['Ocean views', 'Natural materials', 'Sheer curtains', 'Linen bedding'],
                fullDesc: 'Coastal living at its finest. This master retreat features light oak flooring, crisp white linens, and subtle nautical accents. The sheer curtains allow soft light to filter through, creating a serene and airy atmosphere that captures the essence of beachside living.'
            }, {
                id: 3,
                name: 'Urban Master Loft',
                description: 'Contemporary master bedroom with exposed brick, high ceilings, and industrial-chic decor.',
                category: 'master',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Master',
                features: ['Exposed brick', 'High ceilings', 'Industrial lighting', 'Open layout'],
                fullDesc: 'This urban master loft combines industrial elements with modern comfort. The exposed brick wall creates a striking focal point, while the high ceilings and large windows make the space feel open and airy. Contemporary furniture and statement lighting complete the look.'
            }, {
                id: 4,
                name: 'Classic Master Elegance',
                description: 'Timeless master bedroom with tufted headboard, ornate mirror, and traditional charm.',
                category: 'master',
                image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
                tag: 'Master',
                features: ['Tufted headboard', 'Antique mirror', 'Crown molding', 'Silk drapes'],
                fullDesc: 'Classic elegance meets modern comfort in this timeless master bedroom. The tufted headboard and antique mirror add a touch of old-world charm, while the silk drapes and crown molding elevate the space. This design celebrates traditional craftsmanship with contemporary livability.'
            }, {
                id: 5,
                name: 'Minimal Modern',
                description: 'Clean-lined modern bedroom with a monochrome palette and sculptural furniture pieces.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Modern',
                features: ['Monochrome palette', 'Sculptural furniture', 'Minimal decor', 'Floor-to-ceiling windows'],
                fullDesc: 'This modern bedroom embraces the less-is-more philosophy with a striking monochrome palette. The sculptural furniture pieces serve as functional art, while the floor-to-ceiling windows flood the space with natural light. Every element is carefully curated for maximum visual impact.'
            }, {
                id: 6,
                name: 'Bohemian Modern',
                description: 'Eclectic modern bedroom with mixed textures, global accents, and a relaxed vibe.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80',
                tag: 'Modern',
                features: ['Mixed textures', 'Global accents', 'Relaxed vibe', 'Natural materials'],
                fullDesc: 'This bohemian modern bedroom is a global tapestry of textures and colors. Natural materials like rattan and wood mix with rich textiles from around the world. The relaxed, layered aesthetic creates a space that feels both curated and lived-in.'
            }, {
                id: 7,
                name: 'Scandinavian Modern',
                description: 'Light and airy modern bedroom with wood tones, white walls, and cozy textiles.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=600&q=80',
                tag: 'Modern',
                features: ['Light wood tones', 'White walls', 'Cozy textiles', 'Natural light'],
                fullDesc: 'Scandinavian design principles shine in this modern bedroom. Light wood floors and white walls create a canvas for cozy textiles and warm accents. The thoughtful layering of textures — from chunky knits to smooth linens — makes this space feel inviting and serene.'
            }, {
                id: 8,
                name: 'Mid-Century Modern',
                description: 'Retro-inspired modern bedroom with iconic furniture, bold colors, and geometric patterns.',
                category: 'modern',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Modern',
                features: ['Retro furniture', 'Bold accent colors', 'Geometric patterns', 'Walnut wood'],
                fullDesc: 'This mid-century modern bedroom celebrates the iconic design era with a fresh twist. Walnut wood furniture, bold accent colors, and geometric patterns come together to create a space that feels both nostalgic and contemporary. It\'s a vibrant nod to design history.'
            }, {
                id: 9,
                name: 'Opulent Luxury Suite',
                description: 'Extravagant luxury bedroom with crystal chandelier, silk upholstery, and gold accents.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80',
                tag: 'Luxury',
                features: ['Crystal chandelier', 'Silk upholstery', 'Gold accents', 'Marble details'],
                fullDesc: 'Indulge in the epitome of luxury with this opulent bedroom suite. A stunning crystal chandelier sets the tone, while silk upholstery and gold accents add warmth and richness. Marble details on the fireplace and bathroom elevate this space to palace-like proportions.'
            }, {
                id: 10,
                name: 'Contemporary Luxury',
                description: 'Modern luxury bedroom with designer finishes, statement art, and custom cabinetry.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Luxury',
                features: ['Designer finishes', 'Statement art', 'Custom cabinetry', 'Smart lighting'],
                fullDesc: 'Contemporary luxury redefined. This bedroom features bespoke cabinetry, designer finishes, and a carefully curated art collection. The smart lighting system allows you to create the perfect mood, while the custom furniture ensures every piece fits perfectly within the space.'
            }, {
                id: 11,
                name: 'Art Deco Luxury',
                description: 'Glamorous Art Deco bedroom with geometric patterns, mirrored furniture, and velvet textures.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
                tag: 'Luxury',
                features: ['Art Deco patterns', 'Mirrored furniture', 'Velvet textures', 'Metallic accents'],
                fullDesc: 'Step into the glamour of the Art Deco era with this luxurious bedroom. Geometric patterns, mirrored furniture, and sumptuous velvet textures create a space that exudes sophistication. Metallic accents in gold and brass add the perfect finishing touch to this opulent design.'
            }, {
                id: 12,
                name: 'Private Estate Luxury',
                description: 'Estate-level luxury bedroom with private terrace, marble fireplace, and panoramic views.',
                category: 'luxury',
                image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80',
                tag: 'Luxury',
                features: ['Private terrace', 'Marble fireplace', 'Panoramic views', 'Custom furniture'],
                fullDesc: 'This estate-level luxury bedroom offers the ultimate in refined living. The private terrace provides panoramic views, while the marble fireplace adds warmth and elegance. Every piece of furniture is custom-made, ensuring a truly bespoke and exclusive experience.'
            }, {
                id: 13,
                name: 'Pure Minimal Sanctuary',
                description: 'Ultra-minimal bedroom with hidden storage, clean lines, and a meditative atmosphere.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Minimal',
                features: ['Hidden storage', 'Clean lines', 'Meditative atmosphere', 'Neutral palette'],
                fullDesc: 'Pure minimalism at its finest. This sanctuary features hidden storage solutions that maintain the clean lines and uncluttered aesthetic. The meditative atmosphere is enhanced by a neutral palette and carefully selected furniture that prioritizes function and form in equal measure.'
            }, {
                id: 14,
                name: 'Wabi-Sabi Minimal',
                description: 'Minimal bedroom embracing imperfection with organic textures, raw materials, and earthy tones.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=600&q=80',
                tag: 'Minimal',
                features: ['Organic textures', 'Raw materials', 'Earthy tones', 'Handcrafted pieces'],
                fullDesc: 'The Wabi-Sabi philosophy of finding beauty in imperfection is celebrated in this minimal bedroom. Organic textures, raw materials, and earthy tones create a space that feels grounded and authentic. Handcrafted pieces add character and tell a story of artisanal craftsmanship.'
            }, {
                id: 15,
                name: 'Minimalist Monochrome',
                description: 'Bold minimal bedroom with black and white contrast, geometric forms, and strong lines.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Minimal',
                features: ['Black & white contrast', 'Geometric forms', 'Strong lines', 'Strategic lighting'],
                fullDesc: 'This minimal bedroom makes a bold statement with its dramatic black and white contrast. Geometric forms and strong lines define the space, while strategic lighting highlights key architectural elements. It\'s a study in minimalism that feels both powerful and serene.'
            }, {
                id: 16,
                name: 'Nordic Minimal',
                description: 'Scandinavian-inspired minimal bedroom with pale woods, cozy textiles, and soft lighting.',
                category: 'minimal',
                image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80',
                tag: 'Minimal',
                features: ['Pale wood tones', 'Cozy textiles', 'Soft lighting', 'Simple forms'],
                fullDesc: 'Nordic minimalism creates a warm and inviting atmosphere in this bedroom. Pale wood tones, cozy textiles, and soft lighting combine to create a space that feels both modern and timeless. The simple forms and thoughtful details reflect the essence of Scandinavian design.'
            }];

            // ---- DOM refs ----
            const panel = document.getElementById('detailPanel');
            const overlay = document.getElementById('overlayBg');
            const panelClose = document.getElementById('panelClose');
            const panelCloseBtn = document.getElementById('panelCloseBtn');
            const panelImage = document.getElementById('panelImage');
            const panelCategory = document.getElementById('panelCategory');
            const panelName = document.getElementById('panelName');
            const panelDesc = document.getElementById('panelDesc');
            const panelFeatures = document.getElementById('panelFeatures');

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
                        const id = parseInt(this.dataset.id);
                        const item = designData.find(d => d.id === id);
                        if (item) openDetailPanel(item);
                    });
                });

                // ---- Quick view ----
                container.querySelectorAll('.quick-view').forEach(el => {
                    el.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const card = this.closest('.design-card');
                        const id = parseInt(card.dataset.id);
                        const item = designData.find(d => d.id === id);
                        if (item) openDetailPanel(item);
                    });
                });

                // ---- Card click ----
                container.querySelectorAll('.design-card').forEach(card => {
                    card.addEventListener('click', function() {
                        const id = parseInt(this.dataset.id);
                        const item = designData.find(d => d.id === id);
                        if (item) openDetailPanel(item);
                    });
                });
            }

            // ---- Detail Panel ----
            function openDetailPanel(item) {
                panelImage.src = item.image;
                panelImage.alt = item.name;
                panelCategory.textContent = item.tag;
                panelName.textContent = item.name;
                panelDesc.textContent = item.fullDesc || item.description;

                // Features
                panelFeatures.innerHTML = '';
                if (item.features && item.features.length) {
                    item.features.forEach(f => {
                        const span = document.createElement('span');
                        span.textContent = '✨ ' + f;
                        panelFeatures.appendChild(span);
                    });
                }

                panel.classList.add('active');
                overlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }

            function closeDetailPanel() {
                panel.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }

            // ---- Panel events ----
            panelClose.addEventListener('click', closeDetailPanel);
            panelCloseBtn.addEventListener('click', closeDetailPanel);
            overlay.addEventListener('click', closeDetailPanel);

            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && panel.classList.contains('active')) {
                    closeDetailPanel();
                }
            });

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
                }, 3500);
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
            renderCards('master', 'masterGrid');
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

            console.log('🛏️ InterioLux — Bedroom Collection');
            console.log(`🛋️ ${designData.length} bedroom designs loaded across 4 categories.`);

        })();