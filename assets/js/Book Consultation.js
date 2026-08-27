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
            } else {
                fadeElements.forEach(function(el) {
                    el.classList.add('visible');
                });
            }

            // ---- FORM VALIDATION ----
            const form = document.getElementById('bookingForm');
            const successMessage = document.getElementById('successMessage');
            const bookAnotherBtn = document.getElementById('bookAnotherBtn');

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const phoneInput = document.getElementById('phone');
            const categoryInput = document.getElementById('category');
            const dateInput = document.getElementById('date');
            const timeInput = document.getElementById('time');
            const messageInput = document.getElementById('message');

            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const phoneError = document.getElementById('phoneError');
            const categoryError = document.getElementById('categoryError');
            const dateError = document.getElementById('dateError');
            const timeError = document.getElementById('timeError');
            const messageError = document.getElementById('messageError');

            // Set min date to today
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);

            // Real-time validation helpers
            function validateField(input, errorEl, validator) {
                const result = validator(input.value);
                if (input.value.length > 0 || input.type === 'date' || input.type === 'time' || input.tagName === 'SELECT') {
                    if (result.valid) {
                        input.classList.remove('error');
                        input.classList.add('success');
                        errorEl.classList.remove('show');
                    } else {
                        input.classList.remove('success');
                        input.classList.add('error');
                        errorEl.textContent = result.message;
                        errorEl.classList.add('show');
                    }
                } else {
                    input.classList.remove('error', 'success');
                    errorEl.classList.remove('show');
                }
                return result.valid;
            }

            const validators = {
                name: (val) => {
                    const trimmed = val.trim();
                    if (trimmed.length === 0) return { valid: false, message: 'Please enter your full name.' };
                    if (trimmed.length < 2) return { valid: false, message: 'Name must be at least 2 characters.' };
                    return { valid: true, message: '' };
                },
                email: (val) => {
                    const trimmed = val.trim();
                    if (trimmed.length === 0) return { valid: false, message: 'Please enter your email address.' };
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(trimmed)) return { valid: false, message: 'Please enter a valid email address.' };
                    return { valid: true, message: '' };
                },
                phone: (val) => {
                    const trimmed = val.trim();
                    if (trimmed.length === 0) return { valid: false, message: 'Please enter your phone number.' };
                    const phoneRegex = /^[\+\d\s\-\(\)]{7,20}$/;
                    if (!phoneRegex.test(trimmed)) return { valid: false, message: 'Please enter a valid phone number.' };
                    return { valid: true, message: '' };
                },
                category: (val) => {
                    if (val === '') return { valid: false, message: 'Please select a design category.' };
                    return { valid: true, message: '' };
                },
                date: (val) => {
                    if (val === '') return { valid: false, message: 'Please select a preferred date.' };
                    const selectedDate = new Date(val);
                    const todayDate = new Date();
                    todayDate.setHours(0, 0, 0, 0);
                    if (selectedDate < todayDate) return { valid: false, message: 'Date must be today or in the future.' };
                    return { valid: true, message: '' };
                },
                time: (val) => {
                    if (val === '') return { valid: false, message: 'Please select a preferred time.' };
                    return { valid: true, message: '' };
                },
                message: (val) => {
                    const trimmed = val.trim();
                    if (trimmed.length === 0) return { valid: true, message: '' }; // Optional
                    if (trimmed.length < 10) return { valid: false, message: 'Message must be at least 10 characters.' };
                    return { valid: true, message: '' };
                }
            };

            // Event listeners for real-time feedback
            nameInput.addEventListener('blur', function() { validateField(this, nameError, validators.name); });
            nameInput.addEventListener('input', function() { if (this.value.length > 0) validateField(this, nameError, validators
                    .name); });

            emailInput.addEventListener('blur', function() { validateField(this, emailError, validators.email); });
            emailInput.addEventListener('input', function() { if (this.value.length > 0) validateField(this, emailError, validators
                    .email); });

            phoneInput.addEventListener('blur', function() { validateField(this, phoneError, validators.phone); });
            phoneInput.addEventListener('input', function() { if (this.value.length > 0) validateField(this, phoneError, validators
                    .phone); });

            categoryInput.addEventListener('change', function() { validateField(this, categoryError, validators.category); });

            dateInput.addEventListener('blur', function() { validateField(this, dateError, validators.date); });
            dateInput.addEventListener('change', function() { validateField(this, dateError, validators.date); });

            timeInput.addEventListener('blur', function() { validateField(this, timeError, validators.time); });
            timeInput.addEventListener('change', function() { validateField(this, timeError, validators.time); });

            messageInput.addEventListener('blur', function() { validateField(this, messageError, validators.message); });
            messageInput.addEventListener('input', function() { if (this.value.length > 0) validateField(this, messageError,
                    validators.message); });

            // ---- Form Submit ----
            form.addEventListener('submit', function(e) {
                e.preventDefault();

                // Validate all fields
                const isNameValid = validateField(nameInput, nameError, validators.name);
                const isEmailValid = validateField(emailInput, emailError, validators.email);
                const isPhoneValid = validateField(phoneInput, phoneError, validators.phone);
                const isCategoryValid = validateField(categoryInput, categoryError, validators.category);
                const isDateValid = validateField(dateInput, dateError, validators.date);
                const isTimeValid = validateField(timeInput, timeError, validators.time);
                const isMessageValid = validateField(messageInput, messageError, validators.message);

                if (isNameValid && isEmailValid && isPhoneValid && isCategoryValid && isDateValid && isTimeValid &&
                    isMessageValid) {
                    // Show success message
                    form.style.display = 'none';
                    successMessage.classList.add('show');

                    // Log to console (for demo purposes)
                    console.log('📅 Consultation booked successfully!');
                    console.log('Name:', nameInput.value);
                    console.log('Email:', emailInput.value);
                    console.log('Phone:', phoneInput.value);
                    console.log('Category:', categoryInput.value);
                    console.log('Date:', dateInput.value);
                    console.log('Time:', timeInput.value);
                    console.log('Message:', messageInput.value);

                    // In a real scenario, you would send this data to a server

                } else {
                    // Focus the first invalid field
                    const firstError = form.querySelector('.error');
                    if (firstError) {
                        firstError.focus();
                    }
                    // Scroll to the error
                    const errorSection = form.querySelector('.error');
                    if (errorSection) {
                        errorSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }
            });

            // ---- Book Another Consultation ----
            bookAnotherBtn.addEventListener('click', function() {
                successMessage.classList.remove('show');
                form.style.display = 'block';
                form.reset();
                form.querySelectorAll('input, select, textarea').forEach(el => {
                    el.classList.remove('success', 'error');
                });
                document.querySelectorAll('.error-message').forEach(el => {
                    el.classList.remove('show');
                });
                // Clear date input min attribute reset if needed
                dateInput.setAttribute('min', today);
                window.scrollTo({ top: document.getElementById('booking').offsetTop - 100, behavior: 'smooth' });
            });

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

            console.log('📅 InterioLux — Book Consultation');
            console.log('✨ Ready to design your dream space!');

        })();