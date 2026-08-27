(function() {
            'use strict';

            // ---- Gallery Data ----
            const galleryData = [{
                id: 1,
                title: 'Modern Minimalist Living',
                category: 'living-room',
                categoryLabel: 'Living Room',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80'
            }, {
                id: 2,
                title: 'Scandinavian Cozy Living',
                category: 'living-room',
                categoryLabel: 'Living Room',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80'
            }, {
                id: 3,
                title: 'Elegant Dining with Chandelier',
                category: 'dining-room',
                categoryLabel: 'Dining Room',
                image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&q=80'
            }, {
                id: 4,
                title: 'Rustic Farmhouse Dining',
                category: 'dining-room',
                categoryLabel: 'Dining Room',
                image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=400&q=80'
            }, {
                id: 5,
                title: 'Modern Luxury Kitchen',
                category: 'kitchen',
                categoryLabel: 'Kitchen',
                image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&q=80'
            }, {
                id: 6,
                title: 'Contemporary Kitchen with Island',
                category: 'kitchen',
                categoryLabel: 'Kitchen',
                image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400&q=80'
            }, {
                id: 7,
                title: 'Serene Master Bedroom',
                category: 'bedroom',
                categoryLabel: 'Bedroom',
                image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&q=80'
            }, {
                id: 8,
                title: 'Boho Style Bedroom Retreat',
                category: 'bedroom',
                categoryLabel: 'Bedroom',
                image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80'
            }, {
                id: 9,
                title: 'Playful Kids Bedroom',
                category: 'kids-bedroom',
                categoryLabel: 'Kids Bedroom',
                image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&q=80'
            }, {
                id: 10,
                title: 'Adventure Themed Kids Room',
                category: 'kids-bedroom',
                categoryLabel: 'Kids Bedroom',
                image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=400&q=80'
            }, {
                id: 11,
                title: 'Grand Foyer with Marble Floor',
                category: 'foyer',
                categoryLabel: 'Foyer',
                image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=400&q=80'
            }, {
                id: 12,
                title: 'Minimalist Foyer with Mirror',
                category: 'foyer',
                categoryLabel: 'Foyer',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80'
            }, {
                id: 13,
                title: 'Warm Living Room with Fireplace',
                category: 'living-room',
                categoryLabel: 'Living Room',
                image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=80'
            }, {
                id: 14,
                title: 'Coastal Dining Room',
                category: 'dining-room',
                categoryLabel: 'Dining Room',
                image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&q=80'
            }, {
                id: 15,
                title: 'Sleek Modern Kitchen',
                category: 'kitchen',
                categoryLabel: 'Kitchen',
                image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400&q=80'
            }, {
                id: 16,
                title: 'Elegant Kids Bedroom',
                category: 'kids-bedroom',
                categoryLabel: 'Kids Bedroom',
                image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&q=80'
            }, {
                id: 17,
                title: 'Luxury Bedroom Suite',
                category: 'bedroom',
                categoryLabel: 'Bedroom',
                image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&q=80'
            }, {
                id: 18,
                title: 'Stylish Foyer with Art',
                category: 'foyer',
                categoryLabel: 'Foyer',
                image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=400&q=80'
            }];

            // ---- DOM refs ----
            const grid = document.getElementById('galleryGrid');
            const filterBtns = document.querySelectorAll('.filter-btn');
            const lightbox = document.getElementById('lightbox');
            const lightboxImg = document.getElementById('lightboxImage');
            const lightboxClose = document.getElementById('lightboxClose');
            const lightboxPrev = document.getElementById('lightboxPrev');
            const lightboxNext = document.getElementById('lightboxNext');
            const lbCategory = document.getElementById('lbCategory');
            const lbTitle = document.getElementById('lbTitle');

            let currentFilter = 'all';
            let currentItems = [];
            let currentIndex = 0;

            // ---- Render gallery ----
            function renderGallery(filter) {
                const filtered = filter === 'all' ?
                    galleryData :
                    galleryData.filter(item => item.category === filter);

                currentItems = filtered;

                if (filtered.length === 0) {
                    grid.innerHTML = `
                        <div class="no-results">
                            <i class="fas fa-search"></i>
                            No images found for this category.
                        </div>
                    `;
                    return;
                }

                let html = '';
                filtered.forEach((item, index) => {
                    html += `
                        <div class="gallery-item" data-index="${index}" data-id="${item.id}">
                            <img src="${item.thumb}" alt="${item.title}" loading="lazy" />
                            <div class="expand-icon"><i class="fas fa-expand"></i></div>
                            <div class="overlay">
                                <span class="category-tag">${item.categoryLabel}</span>
                                <span class="item-title">${item.title}</span>
                                <span class="item-sub">Click to view</span>
                            </div>
                        </div>
                    `;
                });

                grid.innerHTML = html;

                // Attach click events to each item
                document.querySelectorAll('.gallery-item').forEach((el) => {
                    el.addEventListener('click', function() {
                        const idx = parseInt(this.dataset.index);
                        openLightbox(idx);
                    });
                });
            }

            // ---- Lightbox ----
            function openLightbox(index) {
                if (!currentItems.length) return;
                currentIndex = index;
                const item = currentItems[index];
                lightboxImg.src = item.image;
                lightboxImg.alt = item.title;
                lbCategory.textContent = item.categoryLabel;
                lbTitle.textContent = item.title;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }

            function closeLightbox() {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }

            function navigateLightbox(direction) {
                if (!currentItems.length) return;
                const newIndex = currentIndex + direction;
                if (newIndex < 0 || newIndex >= currentItems.length) return;
                currentIndex = newIndex;
                const item = currentItems[currentIndex];
                lightboxImg.src = item.image;
                lightboxImg.alt = item.title;
                lbCategory.textContent = item.categoryLabel;
                lbTitle.textContent = item.title;
            }

            // ---- Filter buttons ----
            filterBtns.forEach((btn) => {
                btn.addEventListener('click', function() {
                    filterBtns.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    currentFilter = this.dataset.filter;
                    renderGallery(currentFilter);
                });
            });

            // ---- Lightbox event listeners ----
            lightboxClose.addEventListener('click', closeLightbox);

            lightboxPrev.addEventListener('click', function(e) {
                e.stopPropagation();
                navigateLightbox(-1);
            });

            lightboxNext.addEventListener('click', function(e) {
                e.stopPropagation();
                navigateLightbox(1);
            });

            // Close on backdrop click
            lightbox.addEventListener('click', function(e) {
                if (e.target === this) {
                    closeLightbox();
                }
            });

            // Keyboard support
            document.addEventListener('keydown', function(e) {
                if (!lightbox.classList.contains('active')) return;
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') navigateLightbox(-1);
                if (e.key === 'ArrowRight') navigateLightbox(1);
            });

            // ---- Hamburger menu ----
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

            // ---- Init ----
            renderGallery('all');

            // ---- Handle resize for responsive grid ----
            let resizeTimer;
            window.addEventListener('resize', function() {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(() => {
                    // Re-render with same filter to adjust layout
                    renderGallery(currentFilter);
                }, 200);
            });

            console.log('✨ InterioLux Gallery — Explore our curated interior designs.');
            console.log(`📸 ${galleryData.length} images loaded across 6 categories.`);

        })();