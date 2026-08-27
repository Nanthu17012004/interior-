  (function() {
            'use strict';

            // ---- Design Data ----
            const designData = [{
                id: 1,
                name: 'Adventure Explorer',
                description: 'A fun-filled boys room with a jungle theme, climbing wall, and hidden storage.',
                category: 'boys',
                image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
                tag: 'Boys',
                features: ['Jungle theme', 'Climbing wall', 'Hidden storage', 'Adventure decor'],
                fullDesc: 'This adventure-themed boys room transforms everyday play into an exciting journey. The jungle-inspired mural and climbing wall encourage physical activity, while the cleverly hidden storage keeps toys organized. It\'s a space that grows with your little explorer.'
            }, {
                id: 2,
                name: 'Sports Star Suite',
                description: 'A dynamic boys room with sports-themed decor, a study nook, and plenty of storage.',
                category: 'boys',
                image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80',
                tag: 'Boys',
                features: ['Sports decor', 'Study nook', 'Ample storage', 'Team colors'],
                fullDesc: 'Designed for the young sports enthusiast, this room features team colors, memorabilia displays, and a dedicated study nook. The smart storage solutions keep gear organized, while the vibrant energy of the space inspires both play and focus.'
            }, {
                id: 3,
                name: 'Space Explorer',
                description: 'A cosmic-themed boys room with a starry ceiling, rocket ship bed, and galaxy mural.',
                category: 'boys',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Boys',
                features: ['Starry ceiling', 'Rocket ship bed', 'Galaxy mural', 'Glow-in-the-dark stars'],
                fullDesc: 'This cosmic bedroom ignites the imagination with a stunning galaxy mural and a starry ceiling that glows at night. The rocket ship bed serves as both a cozy sleeping space and a launchpad for dreams. It\'s a room that truly reaches for the stars.'
            }, {
                id: 4,
                name: 'Urban Loft Kids',
                description: 'A modern boys room with industrial elements, a climbing wall, and a cozy reading nook.',
                category: 'boys',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Boys',
                features: ['Industrial design', 'Climbing wall', 'Reading nook', 'Open shelving'],
                fullDesc: 'This urban-inspired kids room combines industrial chic with playful functionality. The climbing wall adds an active element, while the cozy reading nook encourages quiet time. Open shelving displays favorite books and treasures, making this room both stylish and personal.'
            }, {
                id: 5,
                name: 'Princess Dream Castle',
                description: 'A magical girls room with a castle canopy bed, fairy lights, and soft pink tones.',
                category: 'girls',
                image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80',
                tag: 'Girls',
                features: ['Castle canopy bed', 'Fairy lights', 'Pink tones', 'Dressing table'],
                fullDesc: 'Every little princess deserves a castle, and this room delivers with a stunning canopy bed fit for royalty. Soft pink tones, twinkling fairy lights, and a charming dressing table create a dreamy space where imagination takes center stage.'
            }, {
                id: 6,
                name: 'Whimsical Meadow',
                description: 'A nature-inspired girls room with floral wall art, pastel colors, and cozy textures.',
                category: 'girls',
                image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=600&q=80',
                tag: 'Girls',
                features: ['Floral art', 'Pastel colors', 'Cozy textures', 'Nature theme'],
                fullDesc: 'This whimsical meadow room brings the outdoors inside with beautiful floral wall art and soft pastel hues. Cozy textures and nature-inspired accents create a calming atmosphere, while the thoughtful design encourages a love for the natural world.'
            }, {
                id: 7,
                name: 'Boho Chic Retreat',
                description: 'A stylish girls room with bohemian decor, macramé accents, and a teepee reading corner.',
                category: 'girls',
                image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80',
                tag: 'Girls',
                features: ['Bohemian decor', 'Macramé accents', 'Teepee corner', 'Warm tones'],
                fullDesc: 'This bohemian-inspired room is a stylish retreat for the creative girl. The teepee reading corner offers a cozy hideaway, while macramé and woven accents add texture and warmth. The eclectic mix of patterns and colors creates a space that\'s uniquely personal.'
            }, {
                id: 8,
                name: 'Unicorn Paradise',
                description: 'A magical girls room with rainbow colors, unicorn decor, and a dreamy atmosphere.',
                category: 'girls',
                image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
                tag: 'Girls',
                features: ['Rainbow colors', 'Unicorn decor', 'Dreamy atmosphere', 'Glitter accents'],
                fullDesc: 'This unicorn paradise is every little girl\'s dream come true. Rainbow colors, magical unicorn decor, and glitter accents create a whimsical atmosphere that sparks joy. The dreamy design encourages imaginative play and sweet dreams.'
            }, {
                id: 9,
                name: 'Cozy Nursery Nook',
                description: 'A warm and inviting baby room with soft lighting, neutral tones, and comfortable glider.',
                category: 'baby',
                image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
                tag: 'Baby',
                features: ['Soft lighting', 'Neutral tones', 'Comfortable glider', 'Calming atmosphere'],
                fullDesc: 'This cozy nursery nook is designed for peaceful moments and sweet dreams. Soft lighting and neutral tones create a calming atmosphere, while the comfortable glider is perfect for bedtime stories. Every detail is thoughtfully chosen for baby\'s comfort and parents\' ease.'
            }, {
                id: 10,
                name: 'Woodland Wonder',
                description: 'A nature-themed baby room with forest animal decor, organic cotton, and gentle colors.',
                category: 'baby',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Baby',
                features: ['Forest animals', 'Organic cotton', 'Gentle colors', 'Woodland theme'],
                fullDesc: 'This woodland wonder room brings the serenity of nature into the nursery. Forest animal decor and organic materials create a safe and soothing environment. The gentle colors and soft textures make this the perfect space for your little one to grow and thrive.'
            }, {
                id: 11,
                name: 'Modern Minimal Nursery',
                description: 'A sleek and modern baby room with clean lines, monochrome palette, and functional design.',
                category: 'baby',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Baby',
                features: ['Clean lines', 'Monochrome palette', 'Functional design', 'Smart storage'],
                fullDesc: 'This modern minimalist nursery proves that simple can be stunning. Clean lines, a sophisticated monochrome palette, and smart storage solutions create a clutter-free environment. The functional design makes everyday tasks easier, while the aesthetic is timeless.'
            }, {
                id: 12,
                name: 'Twinkle Star Nursery',
                description: 'A dreamy baby room with starry decor, soft lighting, and a peaceful ambiance.',
                category: 'baby',
                image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80',
                tag: 'Baby',
                features: ['Starry decor', 'Soft lighting', 'Peaceful ambiance', 'Calming colors'],
                fullDesc: 'This twinkle star nursery creates a magical, peaceful atmosphere for your little one. Starry decor and soft, dimmable lighting help establish a calming sleep environment. The soothing color palette and gentle textures make this room a serene sanctuary for baby.'
            }, {
                id: 13,
                name: 'Creative Study Studio',
                description: 'A bright and inspiring study room with a large desk, art wall, and organizational systems.',
                category: 'study',
                image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=600&q=80',
                tag: 'Study',
                features: ['Large desk', 'Art wall', 'Organizational systems', 'Inspiring colors'],
                fullDesc: 'This creative study studio is designed to inspire learning and productivity. The large desk provides ample workspace, while the art wall displays achievements and inspiration. Smart organizational systems keep supplies tidy, making it easy to focus on studies.'
            }, {
                id: 14,
                name: 'Minimalist Study Nook',
                description: 'A clean and focused study area with a floating desk, ergonomic chair, and natural light.',
                category: 'study',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
                tag: 'Study',
                features: ['Floating desk', 'Ergonomic chair', 'Natural light', 'Focused design'],
                fullDesc: 'This minimalist study nook is all about focus and efficiency. A sleek floating desk maximizes floor space, while the ergonomic chair ensures comfort during long study sessions. Large windows flood the area with natural light, creating an energizing environment for learning.'
            }, {
                id: 15,
                name: 'Colorful Creative Corner',
                description: 'A vibrant study room with color-coded storage, a mood board, and a cozy reading chair.',
                category: 'study',
                image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80',
                tag: 'Study',
                features: ['Color-coded storage', 'Mood board', 'Reading chair', 'Vibrant colors'],
                fullDesc: 'This colorful creative corner is designed for the young visionary. Color-coded storage makes finding supplies a breeze, while the mood board serves as a canvas for inspiration. The cozy reading chair provides a comfortable spot for research and relaxation.'
            }, {
                id: 16,
                name: 'Tech-Savvy Study Hub',
                description: 'A modern study room with integrated technology, adjustable lighting, and a collaborative workspace.',
                category: 'study',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
                tag: 'Study',
                features: ['Integrated tech', 'Adjustable lighting', 'Collaborative workspace', 'Smart organization'],
                fullDesc: 'This tech-savvy study hub is designed for the digital age. Integrated technology and adjustable lighting create the perfect study environment, whether for solo work or group projects. Smart organization systems keep everything in its place, ensuring maximum productivity.'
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
                    const categoryClass = item.category;
                    html += `
                        <div class="design-card ${categoryClass} fade-up ${delayClass}" data-id="${item.id}">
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
                                    <span class="design-tag">${item.tag}</span>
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
            function getCategoryClass(category) {
                const map = {
                    'boys': 'boys',
                    'girls': 'girls',
                    'baby': 'baby',
                    'study': 'study'
                };
                return map[category] || '';
            }

            function openDetailPanel(item) {
                panelImage.src = item.image;
                panelImage.alt = item.name;
                const catClass = getCategoryClass(item.category);
                panelCategory.className = 'panel-category ' + catClass;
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
            renderCards('boys', 'boysGrid');
            renderCards('girls', 'girlsGrid');
            renderCards('baby', 'babyGrid');
            renderCards('study', 'studyGrid');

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

            console.log('🧸 InterioLux — Kids Bedroom Collection');
            console.log(`🎨 ${designData.length} kids bedroom designs loaded across 4 categories.`);

        })();