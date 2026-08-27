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
        const form = document.getElementById('contactForm');
        const successMessage = document.getElementById('successMessage');

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const messageInput = document.getElementById('message');

        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const phoneError = document.getElementById('phoneError');
        const messageError = document.getElementById('messageError');

        // Real-time validation styling
        function validateField(input, errorEl, validator) {
            const result = validator(input.value);
            if (input.value.length > 0) {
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
                if (trimmed.length === 0) return { valid: true, message: '' }; // Optional
                const phoneRegex = /^[\+\d\s\-\(\)]{7,20}$/;
                if (!phoneRegex.test(trimmed)) return { valid: false, message: 'Please enter a valid phone number.' };
                return { valid: true, message: '' };
            },
            message: (val) => {
                const trimmed = val.trim();
                if (trimmed.length === 0) return { valid: false, message: 'Please enter your message.' };
                if (trimmed.length < 10) return { valid: false, message: 'Message must be at least 10 characters.' };
                return { valid: true, message: '' };
            }
        };

        nameInput.addEventListener('blur', function() {
            validateField(this, nameError, validators.name);
        });
        nameInput.addEventListener('input', function() {
            if (this.value.length > 0) validateField(this, nameError, validators.name);
        });

        emailInput.addEventListener('blur', function() {
            validateField(this, emailError, validators.email);
        });
        emailInput.addEventListener('input', function() {
            if (this.value.length > 0) validateField(this, emailError, validators.email);
        });

        phoneInput.addEventListener('blur', function() {
            validateField(this, phoneError, validators.phone);
        });
        phoneInput.addEventListener('input', function() {
            if (this.value.length > 0) validateField(this, phoneError, validators.phone);
        });

        messageInput.addEventListener('blur', function() {
            validateField(this, messageError, validators.message);
        });
        messageInput.addEventListener('input', function() {
            if (this.value.length > 0) validateField(this, messageError, validators.message);
        });

        // ---- Form Submit ----
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validate all fields
            const isNameValid = validateField(nameInput, nameError, validators.name);
            const isEmailValid = validateField(emailInput, emailError, validators.email);
            const isPhoneValid = validateField(phoneInput, phoneError, validators.phone);
            const isMessageValid = validateField(messageInput, messageError, validators.message);

            // For phone, if empty it's valid, but we still need to check if it has content and is invalid
            let phoneCheck = true;
            if (phoneInput.value.trim().length > 0) {
                phoneCheck = validateField(phoneInput, phoneError, validators.phone);
            } else {
                phoneInput.classList.remove('error', 'success');
                phoneError.classList.remove('show');
            }

            if (isNameValid && isEmailValid && isMessageValid && phoneCheck) {
                // Show success message
                form.style.display = 'none';
                successMessage.classList.add('show');

                // Reset form after a delay (for demo purposes)
                setTimeout(() => {
                    form.reset();
                    form.querySelectorAll('input, textarea').forEach(el => {
                        el.classList.remove('success', 'error');
                    });
                    document.querySelectorAll('.error-message').forEach(el => {
                        el.classList.remove('show');
                    });
                }, 300);

                // Log to console
                console.log('📨 Form submitted successfully!');
                console.log('Name:', nameInput.value);
                console.log('Email:', emailInput.value);
                console.log('Phone:', phoneInput.value);
                console.log('Message:', messageInput.value);

                // In a real scenario, you would send this data to a server
                // For demo, we show the success message

                // Reset after 5 seconds to allow resubmission
                setTimeout(() => {
                    successMessage.classList.remove('show');
                    form.style.display = 'block';
                }, 8000);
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

        console.log('📬 InterioLux — Contact Us');
        console.log('💬 We\'d love to hear from you!');

    })();