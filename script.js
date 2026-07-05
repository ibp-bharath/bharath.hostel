/* ================================================
   Bharath Boys Hostel - JavaScript
   - Google Translate integration
   - Mobile menu toggle
   - Smooth scroll + active link highlight
   - Contact form → WhatsApp submission
   - Gallery lightbox
   ================================================ */

(function () {
    'use strict';

    // ---- Footer copyright year ----
    const yearEl = document.getElementById('copyrightYear');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    // ---- WhatsApp Contact Form ----
    // WhatsApp number to receive form submissions (replace with your number in international format, no spaces or special chars)
    const WHATSAPP_NUMBER = '919959667629'; // +91 99596 67629

    // Minimum dwell time before form submission (anti-bot, in ms)
    const MIN_DWELL_MS = 3000;

    /* ================================================
       GOOGLE TRANSLATE
       ================================================ */
    // Initialization is done via the global googleTranslateElementInit
    // defined in index.html after script.js loads

    /* ================================================
       HEADER SCROLL
       ================================================ */
    const header = document.querySelector('.header');
    let lastScroll = 0;

    function handleScroll() {
        const scrollY = window.scrollY || window.pageYOffset;

        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = scrollY;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    /* ================================================
       MOBILE MENU
       ================================================ */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function () {
            const isOpen = navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active', isOpen);
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close menu when clicking any nav link
        navLinks.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    function translateTo(lang) {
        // Wait for Google Translate combo to be ready
        var attempts = 0;
        function tryTranslate() {
            attempts++;
            var combo = document.querySelector('.goog-te-combo');
            if (combo) {
                combo.value = lang;
                combo.dispatchEvent(new Event('change', { bubbles: true }));
                return true;
            }
            if (attempts < 20) {
                setTimeout(tryTranslate, 300);
            }
        }
        tryTranslate();
    }

    /* ================================================
       SMOOTH SCROLL + ACTIVE NAV LINK
       ================================================ */
    const sections = document.querySelectorAll('main section[id]');
    const navAnchors = document.querySelectorAll('.nav-link');

    // Intersection Observer for active nav highlighting
    if (sections.length && navAnchors.length) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        navAnchors.forEach(function (a) {
                            const isActive = a.getAttribute('href') === '#' + id;
                            a.classList.toggle('active', isActive);
                        });
                    }
                });
            },
            { rootMargin: '-30% 0px -60% 0px' }
        );
        sections.forEach(function (s) {
            observer.observe(s);
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* ================================================
       CONTACT FORM → WHATSAPP
       ================================================ */
    var contactForm = document.getElementById('contactForm');
    var formStatus = document.getElementById('formStatus');
    var submitBtn = document.getElementById('submitBtn');
    var formLoadedAtInput = document.getElementById('formLoadedAt');

    // Stamp the time the form became visible
    if (formLoadedAtInput) {
        formLoadedAtInput.value = String(Date.now());
    }

    function setFieldError(field, errorId, message) {
        var errEl = document.getElementById(errorId);
        if (errEl) errEl.textContent = message || '';
        if (field) {
            field.style.borderColor = message ? '#ef4444' : '';
        }
    }

    function validateMobile(mobile) {
        return /^[0-9+\-\s()]{7,15}$/.test(mobile);
    }

    function validateForm(data) {
        var isValid = true;

        // First Name
        if (!data.firstName || data.firstName.trim().length < 1) {
            setFieldError(document.getElementById('firstName'), 'firstNameError', 'Please enter your first name.');
            isValid = false;
        } else {
            setFieldError(document.getElementById('firstName'), 'firstNameError', '');
        }

        // Last Name
        if (!data.lastName || data.lastName.trim().length < 1) {
            setFieldError(document.getElementById('lastName'), 'lastNameError', 'Please enter your last name.');
            isValid = false;
        } else {
            setFieldError(document.getElementById('lastName'), 'lastNameError', '');
        }

        // Mobile Number
        if (!data.mobile || !validateMobile(data.mobile.trim())) {
            setFieldError(document.getElementById('mobile'), 'mobileError', 'Please enter a valid mobile number.');
            isValid = false;
        } else {
            setFieldError(document.getElementById('mobile'), 'mobileError', '');
        }

        // Bed For
        if (!data.bedFor || (data.bedFor !== 'Male' && data.bedFor !== 'Female')) {
            setFieldError(document.getElementById('bedFor'), 'bedForError', 'Please select Male or Female.');
            isValid = false;
        } else {
            setFieldError(document.getElementById('bedFor'), 'bedForError', '');
        }

        // Message is optional — no validation error if empty

        return isValid;
    }

    /**
     * Formats form data as a WhatsApp message string.
     * The message is encoded and returned as a WhatsApp API URL.
     *
     * WhatsApp API format: https://wa.me/<PHONE>?text=<ENCODED_MESSAGE>
     *
     * To change the receiving number, update the WHATSAPP_NUMBER constant above.
     * Use international format without spaces: e.g. '919876543210' for +91 98765 43210
     */
    function buildWhatsAppUrl(data) {
        var lines = [
            'New Booking Enquiry',
            '',
            'First Name: ' + (data.firstName || ''),
            'Last Name: ' + (data.lastName || ''),
            'Mobile: ' + (data.mobile || ''),
            'Bed For: ' + (data.bedFor || ''),
            'Message: ' + (data.message || 'N/A'),
            '',
            'Submitted: ' + (data.timestamp || new Date().toISOString())
        ];
        var message = lines.join('\n');
        return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            var formData = new FormData(contactForm);
            var honeypot = (formData.get('website') || '').toString();
            var loadedAt = parseInt((formData.get('formLoadedAt') || '0').toString(), 10);
            var dwellMs = Date.now() - (loadedAt || Date.now());

            // Honeypot — silently reject bots
            if (honeypot.trim().length > 0) {
                formStatus.className = 'form-status show success';
                formStatus.textContent = "Thank you! We've received your message and will get back to you soon.";
                contactForm.reset();
                if (formLoadedAtInput) {
                    formLoadedAtInput.value = String(Date.now());
                }
                return;
            }

            // Time-on-page guard
            if (!loadedAt || dwellMs < MIN_DWELL_MS) {
                formStatus.className = 'form-status show error';
                formStatus.textContent = 'Please take a moment to review the form before submitting.';
                return;
            }

            // Collect form data
            var data = {
                firstName: (formData.get('firstName') || '').toString().trim(),
                lastName: (formData.get('lastName') || '').toString().trim(),
                mobile: (formData.get('mobile') || '').toString().trim(),
                bedFor: (formData.get('bedFor') || '').toString().trim(),
                message: (formData.get('message') || '').toString().trim(),
                timestamp: new Date().toLocaleString('en-IN', {
                    timeZone: 'Asia/Kolkata',
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                })
            };

            // Validate the form fields
            if (!validateForm(data)) return;

            // Show loading state on button
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            formStatus.className = 'form-status show';
            formStatus.textContent = '';

            try {
                // Build WhatsApp URL with form data
                var whatsappUrl = buildWhatsAppUrl(data);

                // Open WhatsApp in a new tab/window
                window.open(whatsappUrl, '_blank');

                // Show success message
                formStatus.className = 'form-status show success';
                formStatus.textContent = "Thank you! Redirecting you to WhatsApp to confirm your enquiry.";
                contactForm.reset();
                if (formLoadedAtInput) {
                    formLoadedAtInput.value = String(Date.now());
                }
            } catch (err) {
                formStatus.className = 'form-status show error';
                formStatus.textContent = 'Could not open WhatsApp. Please check your connection and try again.';
                console.error('WhatsApp form error:', err);
            } finally {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        });
    }

    /* ================================================
       GALLERY LIGHTBOX
       ================================================ */
    var galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length > 0) {
        var lightbox = document.getElementById('lightbox');
        var lightboxImage = document.getElementById('lightboxImage');
        var lightboxCaption = document.getElementById('lightboxCaption');
        var lightboxCounter = document.getElementById('lightboxCounter');
        var closeBtn = document.getElementById('lightboxClose');
        var prevBtn = document.getElementById('lightboxPrev');
        var nextBtn = document.getElementById('lightboxNext');

        // Build slide array
        var slides = Array.from(galleryItems).map(function (item) {
            var img = item.querySelector('img');
            var fig = item.querySelector('figcaption');
            return {
                src: img ? img.getAttribute('src') : '',
                alt: img ? img.getAttribute('alt') : '',
                caption: fig ? fig.textContent.trim() : ''
            };
        });

        if (slides.length === 1) {
            lightbox.classList.add('is-single');
        }

        var currentIndex = 0;
        var lastFocusedElement = null;

        function show(index) {
            var total = slides.length;
            currentIndex = ((index % total) + total) % total;
            var slide = slides[currentIndex];
            lightboxImage.src = slide.src;
            lightboxImage.alt = slide.alt;
            lightboxCaption.textContent = slide.caption;
            if (total > 1) {
                lightboxCounter.textContent = (currentIndex + 1) + ' of ' + total;
            } else {
                lightboxCounter.textContent = '';
            }
        }

        function open(index) {
            lastFocusedElement = document.activeElement;
            show(index);
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('lightbox-open');
            requestAnimationFrame(function () {
                closeBtn.focus();
            });
        }

        function close() {
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('lightbox-open');
            if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
                lastFocusedElement.focus();
            }
        }

        galleryItems.forEach(function (item, index) {
            var img = item.querySelector('img');
            var label = img
                ? 'View image: ' + (img.getAttribute('alt') || 'Image ' + (index + 1))
                : 'View image ' + (index + 1);

            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', label);

            item.addEventListener('click', function () {
                open(index);
            });

            item.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open(index);
                }
            });
        });

        closeBtn.addEventListener('click', close);
        prevBtn.addEventListener('click', function () { show(currentIndex - 1); });
        nextBtn.addEventListener('click', function () { show(currentIndex + 1); });

        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) close();
        });

        // Keyboard navigation
        document.addEventListener('keydown', function (e) {
            if (lightbox.getAttribute('aria-hidden') === 'true') return;

            if (e.key === 'Escape') {
                e.preventDefault();
                close();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                show(currentIndex - 1);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                show(currentIndex + 1);
            } else if (e.key === 'Tab') {
                var focusables = [closeBtn, prevBtn, nextBtn];
                var first = focusables[0];
                var last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }

    /* ================================================
       LAZY LOAD IMAGES
       ================================================ */
    if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading supported
        document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
            img.src = img.dataset.src || img.src;
        });
    } else {
        // Fallback: Intersection Observer
        var lazyObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var img = entry.target;
                    img.src = img.dataset.src || img.src;
                    lazyObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
            lazyObserver.observe(img);
        });
    }
})();
