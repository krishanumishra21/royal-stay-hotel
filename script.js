document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. DYNAMIC DATES INITIALIZATION
    // ==========================================
    const initializeDates = () => {
        const checkInInput = document.getElementById('check-in');
        const checkOutInput = document.getElementById('check-out');
        
        if (!checkInInput || !checkOutInput) return;

        const today = new Date();
        const yyyy = today.getFullYear();
        let mm = today.getMonth() + 1; // Months start at 0
        let dd = today.getDate();

        if (mm < 10) mm = '0' + mm;
        if (dd < 10) dd = '0' + dd;

        const todayString = `${yyyy}-${mm}-${dd}`;
        checkInInput.min = todayString;
        checkInInput.value = todayString;

        // Set checkout to tomorrow by default
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tYyyy = tomorrow.getFullYear();
        let tMm = tomorrow.getMonth() + 1;
        let tDd = tomorrow.getDate();

        if (tMm < 10) tMm = '0' + tMm;
        if (tDd < 10) tDd = '0' + tDd;

        const tomorrowString = `${tYyyy}-${tMm}-${tDd}`;
        checkOutInput.min = tomorrowString;
        checkOutInput.value = tomorrowString;

        // Update check-out min attribute when check-in changes
        checkInInput.addEventListener('change', (e) => {
            const selectedInDate = new Date(e.target.value);
            const nextDay = new Date(selectedInDate);
            nextDay.setDate(nextDay.getDate() + 1);
            
            const nYyyy = nextDay.getFullYear();
            let nMm = nextDay.getMonth() + 1;
            let nDd = nextDay.getDate();

            if (nMm < 10) nMm = '0' + nMm;
            if (nDd < 10) nDd = '0' + nDd;

            const nextDayString = `${nYyyy}-${nMm}-${nDd}`;
            checkOutInput.min = nextDayString;
            
            // If current checkout is before new checkout min, update it
            if (checkOutInput.value < nextDayString) {
                checkOutInput.value = nextDayString;
            }
        });
    };
    
    initializeDates();

    // ==========================================
    // 2. STICKY NAVIGATION HEADER
    // ==========================================
    const handleScroll = () => {
        if (window.scrollY > 50) {
            document.body.classList.add('scrolled');
        } else {
            document.body.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // ==========================================
    // 3. MOBILE MENU (HAMBURGER)
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = isExpanded ? 'auto' : 'hidden';
    };

    const closeMenu = () => {
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    hamburger.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 992) {
            closeMenu();
        }
    });

    // ==========================================
    // 4. ACTIVE NAVIGATION LINK HIGH LIGHTING
    // ==========================================
    const sections = document.querySelectorAll('section[id], header[id]');
    
    const highlightNav = () => {
        const scrollPosition = window.scrollY + 220; // Offset for sticky header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav);

    // ==========================================
    // 5. TOAST NOTIFICATION SYSTEM
    // ==========================================
    const toastContainer = document.getElementById('toastContainer');

    const showToast = (message, type = 'info', duration = 4000) => {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const iconClass = type === 'success' ? 'fa-circle-check' : 'fa-circle-info';
        
        toast.innerHTML = `
            <i class="fa-solid ${iconClass}"></i>
            <span>${message}</span>
            <span class="toast-close">&times;</span>
        `;
        
        toastContainer.appendChild(toast);
        
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.style.animation = 'toast-in 0.3s cubic-bezier(0.4, 0, 0.2, 1) reverse forwards';
            setTimeout(() => toast.remove(), 300);
        });
        
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.animation = 'toast-in 0.3s cubic-bezier(0.4, 0, 0.2, 1) reverse forwards';
                setTimeout(() => toast.remove(), 300);
            }
        }, duration);
    };

    // ==========================================
    // 6. PALACE EXPERIENCES (INTERACTIVE TABS)
    // ==========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const targetId = btn.getAttribute('data-target');

            // Fade out active content, then swap and fade in new content
            tabContents.forEach(content => {
                if (content.classList.contains('active')) {
                    content.style.opacity = '0';
                    content.style.transform = 'translateY(15px)';
                    
                    setTimeout(() => {
                        content.classList.remove('active');
                        
                        // Reveal target content
                        const targetContent = document.getElementById(targetId);
                        targetContent.classList.add('active');
                        
                        // Force layout reflow before triggering animation
                        void targetContent.offsetWidth;
                        
                        targetContent.style.opacity = '1';
                        targetContent.style.transform = 'translateY(0)';
                    }, 400);
                }
            });
        });
    });

    // ==========================================
    // 7. TESTIMONIAL SLIDER (CAROUSEL)
    // ==========================================
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    const showSlide = (index) => {
        // Remove active class from current slide and dot
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');

        // Update index
        currentSlide = (index + slides.length) % slides.length;

        // Add active class to target slide and dot
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const startSlideShow = () => {
        stopSlideShow();
        slideInterval = setInterval(nextSlide, 5000); // Rotate every 5s
    };

    const stopSlideShow = () => {
        if (slideInterval) clearInterval(slideInterval);
    };

    // Click on dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            startSlideShow(); // Reset timer on click
        });
    });

    // Pause on hover
    const carouselContainer = document.querySelector('.testimonial-carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', stopSlideShow);
        carouselContainer.addEventListener('mouseleave', startSlideShow);
    }

    startSlideShow();

    // ==========================================
    // 8. FLOATING FLOWER PETALS (PARTICLE SYSTEM)
    // ==========================================
    const petalContainer = document.getElementById('petalContainer');
    const MAX_PETALS = 25; // Limit active petals for performance

    const createPetal = () => {
        // If too many petals are active, skip generation to prevent lag
        if (petalContainer.childElementCount >= MAX_PETALS) return;

        const petal = document.createElement('div');
        
        // Randomly choose between Rose red and Marigold orange
        const isMarigold = Math.random() > 0.5;
        petal.className = isMarigold ? 'petal petal-marigold' : 'petal';

        // Random sizing (12px to 24px)
        const size = Math.random() * 12 + 12;
        petal.style.width = `${size}px`;
        petal.style.height = `${isMarigold ? size : size * 1.2}px`;

        // Random starting horizontal position (0% to 100%)
        petal.style.left = `${Math.random() * 100}%`;

        // Random animations times
        const duration = Math.random() * 6 + 8; // 8s to 14s fall time
        const delay = Math.random() * 4; // up to 4s delay

        // Assign 3D tumbling CSS custom properties for hardware-accelerated animations
        petal.style.setProperty('--drift-x', `${Math.random() * 260 - 130}px`);
        petal.style.setProperty('--depth-z', `${Math.random() * 200 - 100}px`);
        petal.style.setProperty('--rot-x', `${Math.random() * 1440 - 720}deg`);
        petal.style.setProperty('--rot-y', `${Math.random() * 1440 - 720}deg`);
        petal.style.setProperty('--rot-z', `${Math.random() * 720 - 360}deg`);

        petal.style.animation = `
            fall ${duration}s linear ${delay}s infinite, 
            blow ${Math.random() * 4 + 3}s ease-in-out ${delay}s infinite alternate
        `;

        // Randomized initial scale for depth perspective
        const scale = Math.random() * 0.5 + 0.6; // 0.6 to 1.1 scale
        petal.style.transform = `scale(${scale})`;
        
        // Slightly blur background petals to simulate camera depth-of-field
        if (scale < 0.75) {
            petal.style.filter = 'blur(1px) drop-shadow(0 2px 4px rgba(74, 9, 18, 0.1))';
        } else {
            petal.style.filter = 'drop-shadow(0 4px 8px rgba(74, 9, 18, 0.15))';
        }
        
        // Set random opacity
        petal.style.opacity = Math.random() * 0.4 + 0.4;

        petalContainer.appendChild(petal);

        // Remove petal after animation duration + delay to clean up DOM
        setTimeout(() => {
            petal.remove();
        }, (duration + delay) * 1000);
    };

    // Populate initial petals
    for (let i = 0; i < 12; i++) {
        setTimeout(createPetal, Math.random() * 3000);
    }

    // Continuously generate petals periodically
    setInterval(createPetal, 1500);

    // ==========================================
    // 9. FORM SUBMISSIONS
    // ==========================================
    
    // Booking Form Submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const checkIn = document.getElementById('check-in').value;
            const checkOut = document.getElementById('check-out').value;
            const guests = document.getElementById('guests').value;
            
            if (new Date(checkOut) <= new Date(checkIn)) {
                showToast('Departure date must be after arrival date.', 'info');
                return;
            }

            showToast('Searching our royal chambers registry...', 'info', 2000);
            
            setTimeout(() => {
                showToast(`Pranam! Ornate chambers are available for ${guests} guests from ${checkIn} to ${checkOut}. Please submit your request below or connect with the royal concierge to confirm your stay.`, 'success', 6000);
                
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    setTimeout(() => {
                        contactSection.scrollIntoView({ behavior: 'smooth' });
                        const subjectInput = document.getElementById('subject');
                        if (subjectInput) {
                            subjectInput.value = `Royal Chamber Booking: ${guests} Guests (${checkIn} to ${checkOut})`;
                        }
                    }, 1200);
                }
            }, 2200);
        });
    }

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;

            showToast('Sending your request to the Royal Concierge desk...', 'info', 1500);
            
            setTimeout(() => {
                showToast(`Pranam, ${name}. Your royal request regarding "${subject}" has been received with devotion. Our palace concierge will reach out to you at ${email} within 2 hours.`, 'success', 6000);
                contactForm.reset();
            }, 1800);
        });
    }

    // ==========================================
    // 10. SCROLL TO TOP BUTTON
    // ==========================================
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    const toggleScrollTopBtn = () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', toggleScrollTopBtn);
    toggleScrollTopBtn();

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================
    // 11. GALLERY LIGHTBOX MODAL
    // ==========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaptionTitle = document.getElementById('lightboxCaptionTitle');
    const lightboxCaptionDesc = document.getElementById('lightboxCaptionDesc');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let currentGalleryIndex = 0;
    const galleryData = [];

    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        const title = item.querySelector('.gallery-caption-title').textContent;
        const desc = item.querySelector('.gallery-caption-desc').textContent;
        const src = item.getAttribute('data-src') || img.src;
        
        galleryData.push({ src, title, desc });
        
        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });

    const openLightbox = (index) => {
        currentGalleryIndex = index;
        updateLightboxContent();
        lightboxModal.classList.add('active');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        stopSlideShow(); // Pause testimonial slideshow when lightbox is active
    };

    const closeLightbox = () => {
        lightboxModal.classList.remove('active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
        startSlideShow(); // Resume testimonial slideshow
    };

    const updateLightboxContent = () => {
        const item = galleryData[currentGalleryIndex];
        lightboxImg.src = item.src;
        lightboxImg.alt = item.title;
        lightboxCaptionTitle.textContent = item.title;
        lightboxCaptionDesc.textContent = item.desc;
    };

    const showPrevImage = () => {
        currentGalleryIndex = (currentGalleryIndex - 1 + galleryData.length) % galleryData.length;
        updateLightboxContent();
    };

    const showNextImage = () => {
        currentGalleryIndex = (currentGalleryIndex + 1) % galleryData.length;
        updateLightboxContent();
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);

    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (!lightboxModal.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        }
    });

    // ==========================================
    // 12. SCROLL REVEAL (INTERSECTION OBSERVER)
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add('active');
        });
    }

    // ==========================================
    // 13. INTERACTIVE 3D CARD TILT & GLARE EFFECT
    // ==========================================
    const tiltCards = document.querySelectorAll('.room-card, .experience-card, .amenity-card');
    
    tiltCards.forEach(card => {
        // Create glare element dynamically
        const glare = document.createElement('div');
        glare.className = 'card-glare';
        card.appendChild(glare);
        
        let ticking = false;
        
        card.addEventListener('mousemove', (e) => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const rect = card.getBoundingClientRect();
                    
                    // Coordinates relative to card
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    const px = x / rect.width;
                    const py = y / rect.height;
                    
                    // Calculate center offsets (-0.5 to 0.5)
                    const cx = px - 0.5;
                    const cy = py - 0.5;
                    
                    // Rotate card based on cursor coordinates (max tilt: 12 degrees)
                    const maxTilt = 12;
                    const rotX = -cy * maxTilt;
                    const rotY = cx * maxTilt;
                    
                    // Remove temporary transition so tracking is instant
                    card.style.transition = 'none';
                    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
                    
                    // Update glare position
                    glare.style.setProperty('--mx', `${px * 100}%`);
                    glare.style.setProperty('--my', `${py * 100}%`);
                    
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            window.requestAnimationFrame(() => {
                // Reset card transform smoothly with premium ease-out transition
                card.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.6s ease, border-color 0.3s ease';
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            });
        });
    });

    // ==========================================
    // 14. 3D MOUSE PARALLAX (HERO SECTION)
    // ==========================================
    const heroSection = document.getElementById('home');
    if (heroSection) {
        const parallaxLayers = [
            { selector: '.hero-tagline-badge', depth: 0.15 },
            { selector: '.hero-title', depth: 0.30 },
            { selector: '.hero-subtitle', depth: 0.20 },
            { selector: '.hero-actions', depth: 0.25 },
            { selector: '.booking-bar-wrapper', depth: 0.10 }
        ];
        
        let ticking = false;
        
        // Ensure 3D rendering context is set
        heroSection.style.perspective = '1500px';
        heroSection.style.transformStyle = 'preserve-3d';
        
        heroSection.addEventListener('mousemove', (e) => {
            if (window.innerWidth < 992) return; // Disable parallax on mobile/tablet for performance
            
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const cx = window.innerWidth / 2;
                    const cy = window.innerHeight / 2;
                    
                    // Get normalized cursor distance from center (-1 to 1)
                    const dx = (e.clientX - cx) / cx;
                    const dy = (e.clientY - cy) / cy;
                    
                    parallaxLayers.forEach(layer => {
                        const el = heroSection.querySelector(layer.selector);
                        if (el) {
                            // Translate amount based on depth
                            const tx = dx * layer.depth * -50;
                            const ty = dy * layer.depth * -50;
                            
                            // Remove transitions during active tracking
                            el.style.transition = 'none';
                            // Apply translate3d with perspective Z-depth
                            el.style.transform = `translate3d(${tx}px, ${ty}px, ${layer.depth * 80}px)`;
                        }
                    });
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        heroSection.addEventListener('mouseleave', () => {
            window.requestAnimationFrame(() => {
                // Reset all layers smoothly with custom cubic-bezier ease
                parallaxLayers.forEach(layer => {
                    const el = heroSection.querySelector(layer.selector);
                    if (el) {
                        el.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
                        el.style.transform = 'translate3d(0, 0, 0)';
                        
                        // Clear transition style after animation finishes
                        setTimeout(() => {
                            el.style.transition = '';
                        }, 600);
                    }
                });
            });
        });
    }
});
