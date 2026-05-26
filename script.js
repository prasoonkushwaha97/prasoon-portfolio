document.addEventListener('DOMContentLoaded', () => {
    // Gallery slide and dot references declared globally within DOMContentLoaded to avoid Temporal Dead Zone (TDZ) ReferenceError
    let slides = [];
    let dots = [];

    // Register Service Worker for PWA support
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Service Worker registered'))
            .catch(err => console.log('Service Worker registration failed:', err));
    }

    // -------------------------------------------------------------
    // Theme Toggle (Dark / Light Mode)
    // -------------------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyElement = document.body;
    const themeIcon = themeToggleBtn.querySelector('i');

    // Load saved theme preference
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    
    if (savedTheme === 'light') {
        bodyElement.classList.remove('dark-theme');
        bodyElement.classList.add('light-theme');
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        bodyElement.classList.add('dark-theme');
        bodyElement.classList.remove('light-theme');
        themeIcon.className = 'fa-solid fa-moon';
    }

    themeToggleBtn.addEventListener('click', () => {
        if (bodyElement.classList.contains('dark-theme')) {
            bodyElement.classList.remove('dark-theme');
            bodyElement.classList.add('light-theme');
            themeIcon.className = 'fa-solid fa-sun';
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            bodyElement.classList.remove('light-theme');
            bodyElement.classList.add('dark-theme');
            themeIcon.className = 'fa-solid fa-moon';
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });

    // -------------------------------------------------------------
    // Mobile Nav Menu Drawer
    // -------------------------------------------------------------
    const menuBtn = document.getElementById('menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');
    const menuIcon = menuBtn.querySelector('i');

    menuBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('open');
        
        if (navLinksContainer.classList.contains('open')) {
            menuIcon.className = 'fa-solid fa-xmark';
        } else {
            menuIcon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when clicking nav link
    const individualLinks = document.querySelectorAll('.nav-link');
    individualLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('open');
            menuIcon.className = 'fa-solid fa-bars';
        });
    });

    // -------------------------------------------------------------
    // Scroll Reveal & Skill Bar Animation
    // -------------------------------------------------------------
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(elem => {
        revealObserver.observe(elem);
    });

    // Specific observer for skills section animation trigger
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    skillsSection.classList.add('revealed');
                }
            });
        }, {
            threshold: 0.2
        });
        skillsObserver.observe(skillsSection);
    }

    // -------------------------------------------------------------
    // Active Link Highlighting on Scroll
    // -------------------------------------------------------------
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // offset header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            individualLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // -------------------------------------------------------------
    // Project Filter logic
    // -------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state on buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // -------------------------------------------------------------
    // Rich Text Editor Synchronization & Formatting Commands
    // -------------------------------------------------------------
    const messageEditor = document.getElementById('message-editor');
    const hiddenMessageInput = document.getElementById('message');

    const updateHiddenMessage = () => {
        if (messageEditor && hiddenMessageInput) {
            const textContent = messageEditor.textContent.trim();
            if (textContent === '') {
                hiddenMessageInput.value = '';
            } else {
                hiddenMessageInput.value = messageEditor.innerHTML;
            }
        }
    };

    if (messageEditor) {
        messageEditor.addEventListener('input', updateHiddenMessage);
        messageEditor.addEventListener('blur', updateHiddenMessage);
    }

    window.formatDoc = (cmd, value = null) => {
        document.execCommand(cmd, false, value);
        if (messageEditor) {
            messageEditor.focus();
        }
        updateHiddenMessage();
    };

    // -------------------------------------------------------------
    // Contact Form Validation and Submission
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Sync editor data before validation check
            updateHiddenMessage();
            
            let isFormValid = true;
            
            // Get inputs
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');

            // Regex for Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // Helper function to handle input validation view states
            const validateField = (input, condition, errorSelector) => {
                const group = input.parentElement;
                if (condition) {
                    group.classList.remove('error');
                } else {
                    group.classList.add('error');
                    isFormValid = false;
                }
            };

            // Validations
            validateField(nameInput, nameInput.value.trim() !== '', 'name-error');
            validateField(emailInput, emailRegex.test(emailInput.value.trim()), 'email-error');
            validateField(subjectInput, subjectInput.value.trim() !== '', 'subject-error');
            validateField(messageInput, messageInput.value.trim() !== '', 'message-error');

            if (isFormValid) {
                // Mock form submission success
                contactForm.style.display = 'none';
                formStatus.style.display = 'flex';
                
                // Optional: In a production app, you would send this data to a backend or service API.
                console.log('Form data submitted:', {
                    name: nameInput.value,
                    email: emailInput.value,
                    subject: subjectInput.value,
                    message: messageInput.value
                });
            }
        });
    }

    // -------------------------------------------------------------
    // Join Us CTA pre-selection
    // -------------------------------------------------------------
    const joinCtaBtn = document.getElementById('join-cta-btn');
    const purposeSelect = document.getElementById('purpose');
    
    if (joinCtaBtn && purposeSelect) {
        joinCtaBtn.addEventListener('click', () => {
            purposeSelect.value = 'join';
        });
    }

    // -------------------------------------------------------------
    // Language Switcher Logic
    // -------------------------------------------------------------
    const langToggleBtn = document.getElementById('lang-toggle-btn');

    // Load saved language preference
    let savedLang = localStorage.getItem('portfolio-lang') || 'en';
    
    // Lightbox references & state
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    
    let currentImageIndex = 0;
    const galleryItems = [];

    // Scan DOM for gallery items and build the array of images
    const scanGalleryItems = () => {
        const items = document.querySelectorAll('.gallery-item');
        galleryItems.length = 0; // reset
        items.forEach((item, idx) => {
            const img = item.querySelector('.gallery-img');
            const capEn = item.querySelector('.gallery-caption .lang-en').textContent.trim();
            const capHi = item.querySelector('.gallery-caption .lang-hi').textContent.trim();
            
            galleryItems.push({
                src: img ? img.getAttribute('src') : 'profile.png',
                captionEn: capEn,
                captionHi: capHi
            });
        });

        // Re-query slides and dots NodeLists to avoid stale references after Admin updates
        slides = document.querySelectorAll('.gallery-slide');
        dots = document.querySelectorAll('.slider-dot');
    };

    // Scan initially
    scanGalleryItems();

    const setLanguage = (lang) => {
        if (lang === 'hi') {
            bodyElement.classList.add('lang-hi-active');
            localStorage.setItem('portfolio-lang', 'hi');
            savedLang = 'hi';
        } else {
            bodyElement.classList.remove('lang-hi-active');
            localStorage.setItem('portfolio-lang', 'en');
            savedLang = 'en';
        }

        // Update lightbox caption dynamically if open
        if (lightbox && lightbox.classList.contains('active')) {
            const item = galleryItems[currentImageIndex];
            if (lightboxCaption && item) {
                lightboxCaption.textContent = lang === 'hi' ? item.captionHi : item.captionEn;
            }
        }
    };

    // Initialize Language
    setLanguage(savedLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            setLanguage(savedLang === 'en' ? 'hi' : 'en');
        });
    }

    // -------------------------------------------------------------
    // Lightbox Gallery Logic
    // -------------------------------------------------------------
    window.openLightbox = (index) => {
        if (!lightbox || !lightboxImg || !lightboxCaption || galleryItems.length === 0) return;
        
        currentImageIndex = index;
        const item = galleryItems[currentImageIndex];
        
        lightboxImg.src = item.src;
        
        const isHindi = bodyElement.classList.contains('lang-hi-active');
        lightboxCaption.textContent = isHindi ? item.captionHi : item.captionEn;
        
        lightbox.classList.add('active');
        bodyElement.style.overflow = 'hidden';
    };

    window.closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.remove('active');
        bodyElement.style.overflow = '';
    };

    window.prevImage = (event) => {
        if (event) event.stopPropagation(); // Stop click propagating to backdrop
        let prevIndex = currentImageIndex - 1;
        if (prevIndex < 0) prevIndex = galleryItems.length - 1;
        window.openLightbox(prevIndex);
    };

    window.nextImage = (event) => {
        if (event) event.stopPropagation(); // Stop click propagating to backdrop
        let nextIndex = currentImageIndex + 1;
        if (nextIndex >= galleryItems.length) nextIndex = 0;
        window.openLightbox(nextIndex);
    };

    // Close lightbox on clicking outside the content
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content-wrapper')) {
                window.closeLightbox();
            }
        });
    }

    // Touch Swipe gestures support for mobile sliding
    let touchStartX = 0;
    let touchEndX = 0;

    if (lightbox) {
        lightbox.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        lightbox.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipeGesture();
        }, { passive: true });
    }

    const handleSwipeGesture = () => {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swiped Left -> Next image
            window.nextImage();
        } else if (touchEndX > touchStartX + swipeThreshold) {
            // Swiped Right -> Prev image
            window.prevImage();
        }
    };

    // Keyboard navigation & closing support
    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            window.closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            window.prevImage();
        } else if (e.key === 'ArrowRight') {
            window.nextImage();
        }
    });

    // -------------------------------------------------------------
    // Page Gallery Slider Logic
    // -------------------------------------------------------------
    let currentSlideIndex = 0;
    // slides and dots NodeLists are declared at the top of DOMContentLoaded and initialized via scanGalleryItems()

    const showSlide = (index) => {
        if (slides.length === 0) return;
        
        // Wrap around limits
        if (index >= slides.length) {
            currentSlideIndex = 0;
        } else if (index < 0) {
            currentSlideIndex = slides.length - 1;
        } else {
            currentSlideIndex = index;
        }

        // Hide all slides, remove active state from all dots
        slides.forEach(slide => slide.classList.remove('active-slide'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Show current slide and activate current dot
        slides[currentSlideIndex].classList.add('active-slide');
        if (dots[currentSlideIndex]) {
            dots[currentSlideIndex].classList.add('active');
        }
    };

    window.moveSlide = (n) => {
        showSlide(currentSlideIndex + n);
    };

    window.setSlide = (index) => {
        showSlide(index);
    };

    // Initialize slide show
    showSlide(0);

    // Touch Swipe gestures support for gallery slider on page
    const sliderContainer = document.querySelector('.gallery-slider-container');
    if (sliderContainer) {
        let sliderTouchStartX = 0;
        let sliderTouchEndX = 0;

        sliderContainer.addEventListener('touchstart', (e) => {
            sliderTouchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        sliderContainer.addEventListener('touchend', (e) => {
            sliderTouchEndX = e.changedTouches[0].screenX;
            const swipeThreshold = 50;
            if (sliderTouchEndX < sliderTouchStartX - swipeThreshold) {
                window.moveSlide(1); // Swipe left -> Next slide
            } else if (sliderTouchEndX > sliderTouchStartX + swipeThreshold) {
                window.moveSlide(-1); // Swipe right -> Prev slide
            }
        }, { passive: true });
    }

    // -------------------------------------------------------------
    // Admin Portal Interactivity & Serialization
    // -------------------------------------------------------------
    const adminTrigger = document.getElementById('admin-trigger');
    const adminLoginModal = document.getElementById('admin-login-modal');
    const adminDashboardModal = document.getElementById('admin-dashboard-modal');
    const adminPasswordInput = document.getElementById('admin-password');
    const loginErrorMsg = document.getElementById('login-error-msg');

    // Admin state
    let profileImageBase64 = null;
    let uploadedProjectImages = {};
    let uploadedGalleryImages = {};

    if (adminTrigger) {
        adminTrigger.addEventListener('click', () => {
            adminPasswordInput.value = '';
            loginErrorMsg.style.display = 'none';
            adminLoginModal.classList.add('active');
        });
    }

    window.closeAdminLogin = () => {
        adminLoginModal.classList.remove('active');
    };

    window.closeAdminDashboard = () => {
        adminDashboardModal.classList.remove('active');
    };

    window.attemptAdminLogin = () => {
        const pass = adminPasswordInput.value.trim();
        if (pass === 'prasoon123') {
            window.closeAdminLogin();
            adminDashboardModal.classList.add('active');
            populateDashboardFields();
        } else {
            loginErrorMsg.style.display = 'block';
        }
    };

    // Support Enter key for login
    if (adminPasswordInput) {
        adminPasswordInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                window.attemptAdminLogin();
            }
        });
    }

    window.switchDbTab = (event, tabId) => {
        // Deactivate all tab buttons and content panels
        document.querySelectorAll('.db-tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.db-tab-content').forEach(content => content.classList.remove('active'));

        // Activate selected
        if (event) event.currentTarget.classList.add('active');
        const activeTab = document.getElementById(tabId);
        if (activeTab) activeTab.classList.add('active');
    };

    // File to Base64 reader helper
    const getBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    };

    // Track profile image upload
    const profileImgInput = document.getElementById('db-profile-img');
    if (profileImgInput) {
        profileImgInput.addEventListener('change', async (e) => {
            if (e.target.files.length > 0) {
                profileImageBase64 = await getBase64(e.target.files[0]);
                const previewImg = document.getElementById('db-profile-img-preview');
                if (previewImg) previewImg.src = profileImageBase64;
            }
        });
    }

    // Populate fields from current DOM
    const populateDashboardFields = () => {
        // Set profile image preview
        const profilePicEl = document.querySelector('.hero-profile-img');
        if (profilePicEl) {
            const previewImg = document.getElementById('db-profile-img-preview');
            if (previewImg) previewImg.src = profilePicEl.getAttribute('src') || 'profile.png';
        }

        // Name & Bio
        const nameElEn = document.querySelector('.logo');
        if (nameElEn) {
            document.getElementById('db-profile-name').value = nameElEn.textContent.trim();
        }
        
        // Email
        const emailEl = document.querySelector('.info-strip-item a[href^="mailto:"]');
        if (emailEl) {
            document.getElementById('db-profile-email').value = emailEl.textContent.trim();
        }

        // Social Links
        const instaEl = document.querySelector('.social-links a[aria-label="Instagram"]');
        if (instaEl) {
            document.getElementById('db-social-instagram').value = instaEl.getAttribute('href') || '';
        }
        const linkedinEl = document.querySelector('.social-links a[aria-label="LinkedIn"]');
        if (linkedinEl) {
            document.getElementById('db-social-linkedin').value = linkedinEl.getAttribute('href') || '';
        }
 
        // Addresses
        const addrEnEl = document.querySelector('.info-strip-item .detail-value.lang-en');
        if (addrEnEl) {
            document.getElementById('db-profile-addr-en').value = addrEnEl.textContent.trim();
        }
        const addrHiEl = document.querySelector('.info-strip-item .detail-value.lang-hi');
        if (addrHiEl) {
            document.getElementById('db-profile-addr-hi').value = addrHiEl.textContent.trim();
        }

        // Hero Taglines
        const welcomeEn = document.querySelector('.hero-welcome.lang-en');
        if (welcomeEn) document.getElementById('db-hero-welcome-en').value = welcomeEn.textContent.trim();
        const welcomeHi = document.querySelector('.hero-welcome.lang-hi');
        if (welcomeHi) document.getElementById('db-hero-welcome-hi').value = welcomeHi.textContent.trim();

        // Hero Titles
        const heroTitleEn = document.querySelector('.hero-title.lang-en');
        if (heroTitleEn) document.getElementById('db-hero-title-en').value = heroTitleEn.innerHTML.trim();
        const heroTitleHi = document.querySelector('.hero-title.lang-hi');
        if (heroTitleHi) document.getElementById('db-hero-title-hi').value = heroTitleHi.innerHTML.trim();

        // Hero Subtitle / Intro
        const heroDescEn = document.querySelector('.hero-subtitle.lang-en');
        if (heroDescEn) document.getElementById('db-hero-desc-en').value = heroDescEn.textContent.trim();
        const heroDescHi = document.querySelector('.hero-subtitle.lang-hi');
        if (heroDescHi) document.getElementById('db-hero-desc-hi').value = heroDescHi.textContent.trim();

        // Hero Quote
        const quoteEn = document.querySelector('.hero-quote.lang-en p');
        if (quoteEn) document.getElementById('db-hero-quote-en').value = quoteEn.textContent.trim();
        const quoteHi = document.querySelector('.hero-quote.lang-hi p');
        if (quoteHi) document.getElementById('db-hero-quote-hi').value = quoteHi.textContent.trim();

        // About Info Meta (University & Interests)
        const uniEl = document.getElementById('about-uni-value');
        if (uniEl) document.getElementById('db-about-university').value = uniEl.textContent.trim();
        const intEn = document.getElementById('about-interests-en');
        if (intEn) document.getElementById('db-about-interests-en').value = intEn.textContent.trim();
        const intHi = document.getElementById('about-interests-hi');
        if (intHi) document.getElementById('db-about-interests-hi').value = intHi.textContent.trim();

        // Bio Paragraphs (scan up to 5)
        const bioParagraphsEn = document.querySelectorAll('.about-info-card p.lang-en');
        for (let i = 0; i < 5; i++) {
            const val = bioParagraphsEn[i] ? bioParagraphsEn[i].textContent.trim() : '';
            const el = document.getElementById(`db-bio-en-${i+1}`);
            if (el) el.value = val;
        }
        const bioParagraphsHi = document.querySelectorAll('.about-info-card p.lang-hi');
        for (let i = 0; i < 5; i++) {
            const val = bioParagraphsHi[i] ? bioParagraphsHi[i].textContent.trim() : '';
            const el = document.getElementById(`db-bio-hi-${i+1}`);
            if (el) el.value = val;
        }

        // Join Us Banner Content
        const joinTitleEn = document.querySelector('.join-banner .join-title.lang-en');
        if (joinTitleEn) document.getElementById('db-join-title-en').value = joinTitleEn.textContent.trim();
        const joinTitleHi = document.querySelector('.join-banner .join-title.lang-hi');
        if (joinTitleHi) document.getElementById('db-join-title-hi').value = joinTitleHi.textContent.trim();
        
        const joinDescEn = document.querySelector('.join-banner .join-desc.lang-en');
        if (joinDescEn) document.getElementById('db-join-desc-en').value = joinDescEn.textContent.trim();
        const joinDescHi = document.querySelector('.join-banner .join-desc.lang-hi');
        if (joinDescHi) document.getElementById('db-join-desc-hi').value = joinDescHi.textContent.trim();

        const joinBtn = document.getElementById('join-cta-btn');
        if (joinBtn) {
            document.getElementById('db-join-btn-url').value = joinBtn.getAttribute('href') || '';
            const btnTextEn = joinBtn.querySelector('.lang-en');
            if (btnTextEn) document.getElementById('db-join-btn-text-en').value = btnTextEn.textContent.trim();
            const btnTextHi = joinBtn.querySelector('.lang-hi');
            if (btnTextHi) document.getElementById('db-join-btn-text-hi').value = btnTextHi.textContent.trim();
        }

        // Render lists
        populateTimelineList();
        populateSkillsList();
        populateProjectsList();
        populateGalleryList();
    };

    // Timeline List Populator
    const populateTimelineList = () => {
        const listContainer = document.getElementById('db-timeline-list');
        listContainer.innerHTML = '';
        const items = document.querySelectorAll('.timeline-item');
        
        items.forEach((item, idx) => {
            // Robust parsing of date (supporting both static date class structure and dynamic span structure)
            let dateEn = '';
            const dateEnEl = item.querySelector('.timeline-date.lang-en') || item.querySelector('.timeline-date .lang-en');
            if (dateEnEl) dateEn = dateEnEl.textContent.trim();

            let dateHi = '';
            const dateHiEl = item.querySelector('.timeline-date.lang-hi') || item.querySelector('.timeline-date .lang-hi');
            if (dateHiEl) dateHi = dateHiEl.textContent.trim();

            // Robust parsing of title
            let titleEn = '';
            const titleEnEl = item.querySelector('.timeline-title.lang-en') || item.querySelector('.timeline-title .lang-en') || item.querySelector('.timeline-title');
            if (titleEnEl) titleEn = titleEnEl.textContent.trim();

            let titleHi = '';
            const titleHiEl = item.querySelector('.timeline-title.lang-hi') || item.querySelector('.timeline-title .lang-hi');
            if (titleHiEl) titleHi = titleHiEl.textContent.trim();
            if (!titleHi && titleEn) titleHi = titleEn; // fallback if no Hindi title is present

            // Robust parsing of description/text
            let descEn = '';
            const descEnEl = item.querySelector('.timeline-text.lang-en') || item.querySelector('.timeline-content p.lang-en') || item.querySelector('p.lang-en');
            if (descEnEl) descEn = descEnEl.textContent.trim();

            let descHi = '';
            const descHiEl = item.querySelector('.timeline-text.lang-hi') || item.querySelector('.timeline-content p.lang-hi') || item.querySelector('p.lang-hi');
            if (descHiEl) descHi = descHiEl.textContent.trim();

            addDbTimelineRow(idx, dateEn, dateHi, titleEn, titleHi, descEn, descHi);
        });
    };

    const addDbTimelineRow = (id, dateEn='', dateHi='', titleEn='', titleHi='', descEn='', descHi='') => {
        const container = document.getElementById('db-timeline-list');
        const formDiv = document.createElement('div');
        formDiv.className = 'db-item-form';
        formDiv.dataset.id = id;
        formDiv.innerHTML = `
            <button class="db-delete-btn" onclick="this.parentElement.remove()" title="Delete Item"><i class="fa-solid fa-trash"></i></button>
            <div class="form-row" style="margin-bottom: 0.5rem; display: flex; gap: 1rem;">
                <div class="form-group" style="flex: 1;">
                    <label>Period (English)</label>
                    <input type="text" class="timeline-date-en" value="${dateEn}" style="width: 100%;">
                </div>
                <div class="form-group" style="flex: 1;">
                    <label>Period (Hindi)</label>
                    <input type="text" class="timeline-date-hi" value="${dateHi}" style="width: 100%;">
                </div>
            </div>
            <div class="form-row" style="margin-bottom: 0.5rem; display: flex; gap: 1rem;">
                <div class="form-group" style="flex: 1;">
                    <label>Title (English)</label>
                    <input type="text" class="timeline-title-en" value="${titleEn}" style="width: 100%;">
                </div>
                <div class="form-group" style="flex: 1;">
                    <label>Title (Hindi)</label>
                    <input type="text" class="timeline-title-hi" value="${titleHi}" style="width: 100%;">
                </div>
            </div>
            <div class="form-row" style="display: flex; gap: 1rem;">
                <div class="form-group" style="flex: 1;">
                    <label>Description (English)</label>
                    <textarea class="timeline-desc-en" rows="2" style="width: 100%;">${descEn}</textarea>
                </div>
                <div class="form-group" style="flex: 1;">
                    <label>Description (Hindi)</label>
                    <textarea class="timeline-desc-hi" rows="2" style="width: 100%;">${descHi}</textarea>
                </div>
            </div>
        `;
        container.appendChild(formDiv);
    };

    window.addDbTimelineItem = () => {
        const nextId = document.querySelectorAll('#db-timeline-list .db-item-form').length;
        addDbTimelineRow(nextId);
    };

    // Projects List Populator
    const populateProjectsList = () => {
        const listContainer = document.getElementById('db-projects-list');
        listContainer.innerHTML = '';
        const items = document.querySelectorAll('.project-card');
        
        items.forEach((item, idx) => {
            // Robust parsing of title
            let titleEn = '';
            const titleEnEl = item.querySelector('.project-card-title.lang-en') || item.querySelector('.project-card-title');
            if (titleEnEl) titleEn = titleEnEl.textContent.trim();

            let titleHi = '';
            const titleHiEl = item.querySelector('.project-card-title.lang-hi');
            if (titleHiEl) titleHi = titleHiEl.textContent.trim();
            if (!titleHi && titleEn) titleHi = titleEn;

            // Robust parsing of description
            let descEn = '';
            const descEnEl = item.querySelector('.project-desc.lang-en') || item.querySelector('.project-card-desc.lang-en') || item.querySelector('p.lang-en');
            if (descEnEl) descEn = descEnEl.textContent.trim();

            let descHi = '';
            const descHiEl = item.querySelector('.project-desc.lang-hi') || item.querySelector('.project-card-desc.lang-hi') || item.querySelector('p.lang-hi');
            if (descHiEl) descHi = descHiEl.textContent.trim();

            const cat = item.dataset.category || 'editorial';

            // Robust parsing of image (falling back if the card uses a CSS graphic/icon box instead of an img tag)
            let img = '';
            const imgEl = item.querySelector('.project-img');
            if (imgEl) {
                img = imgEl.getAttribute('src') || 'profile.png';
            } else {
                img = 'profile.png'; // default fallback for vector/CSS projects
            }

            // Robust parsing of links (both icon links and text button links)
            const links = item.querySelectorAll('.project-links a, a.project-icon-link');
            let linkTextEn = '';
            let linkUrl = '';
            if (links[0]) {
                linkTextEn = links[0].textContent.trim();
                linkUrl = links[0].getAttribute('href') || '';
                if (!linkTextEn) {
                    const ariaLabel = links[0].getAttribute('aria-label');
                    linkTextEn = ariaLabel || 'Link';
                }
            }
            
            let link2TextEn = '';
            let link2Url = '';
            if (links[1]) {
                link2TextEn = links[1].textContent.trim();
                link2Url = links[1].getAttribute('href') || '';
                if (!link2TextEn) {
                    const ariaLabel = links[1].getAttribute('aria-label');
                    link2TextEn = ariaLabel || 'Link';
                }
            }

            addDbProjectRow(idx, titleEn, titleHi, descEn, descHi, cat, img, linkTextEn, linkUrl, link2TextEn, link2Url);
        });
    };

    const addDbProjectRow = (id, titleEn='', titleHi='', descEn='', descHi='', cat='editorial', img='', linkText='', linkUrl='', link2Text='', link2Url='') => {
        const container = document.getElementById('db-projects-list');
        const formDiv = document.createElement('div');
        formDiv.className = 'db-item-form';
        formDiv.dataset.id = id;
        
        // Save current image in state tracking
        uploadedProjectImages[id] = img;

        formDiv.innerHTML = `
            <button class="db-delete-btn" onclick="deleteProjectRow(this, '${id}')" title="Delete Project"><i class="fa-solid fa-trash"></i></button>
            <div class="form-row" style="margin-bottom: 0.5rem; display: flex; gap: 1rem;">
                <div class="form-group" style="flex: 1;">
                    <label>Project Title (English)</label>
                    <input type="text" class="proj-title-en" value="${titleEn}" style="width: 100%;">
                </div>
                <div class="form-group" style="flex: 1;">
                    <label>Project Title (Hindi)</label>
                    <input type="text" class="proj-title-hi" value="${titleHi}" style="width: 100%;">
                </div>
            </div>
            <div class="form-row" style="margin-bottom: 0.5rem; display: flex; gap: 1rem;">
                <div class="form-group" style="flex: 1;">
                    <label>Category</label>
                    <select class="proj-cat" style="width: 100%;">
                        <option value="editorial" ${cat === 'editorial' ? 'selected' : ''}>Editorial & Layout</option>
                        <option value="design" ${cat === 'design' ? 'selected' : ''}>Visual Art & Design</option>
                    </select>
                </div>
                <div class="form-group" style="flex: 1; display: flex; gap: 1rem; align-items: center;">
                    <div style="flex: 1;">
                        <label>Project Image</label>
                        <input type="file" class="proj-img-input" accept="image/*" onchange="trackProjectImageUpload(event, '${id}')" style="width: 100%;">
                    </div>
                    <div class="proj-img-preview-container" style="width: 60px; height: 60px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); overflow: hidden; background: #000; flex-shrink: 0; margin-top: 1rem;">
                        <img class="proj-img-preview" src="${img || 'profile.png'}" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                </div>
            </div>
            <div class="form-row" style="margin-bottom: 0.5rem; display: flex; gap: 1rem;">
                <div class="form-group" style="flex: 1;">
                    <label>Primary Link Button Text (English)</label>
                    <input type="text" class="proj-link-text" value="${linkText}" style="width: 100%;">
                </div>
                <div class="form-group" style="flex: 1;">
                    <label>Primary Link URL</label>
                    <input type="text" class="proj-link-url" value="${linkUrl}" style="width: 100%;">
                </div>
            </div>
            <div class="form-row" style="margin-bottom: 0.5rem; display: flex; gap: 1rem;">
                <div class="form-group" style="flex: 1;">
                    <label>Secondary Link Button Text (English)</label>
                    <input type="text" class="proj-link-text-2" value="${link2Text}" style="width: 100%;">
                </div>
                <div class="form-group" style="flex: 1;">
                    <label>Secondary Link URL</label>
                    <input type="text" class="proj-link-url-2" value="${link2Url}" style="width: 100%;">
                </div>
            </div>
            <div class="form-row" style="display: flex; gap: 1rem;">
                <div class="form-group" style="flex: 1;">
                    <label>Project Description (English)</label>
                    <textarea class="proj-desc-en" rows="2" style="width: 100%;">${descEn}</textarea>
                </div>
                <div class="form-group" style="flex: 1;">
                    <label>Project Description (Hindi)</label>
                    <textarea class="proj-desc-hi" rows="2" style="width: 100%;">${descHi}</textarea>
                </div>
            </div>
        `;
        container.appendChild(formDiv);
    };

    window.deleteProjectRow = (btn, id) => {
        btn.parentElement.remove();
        delete uploadedProjectImages[id];
    };

    window.trackProjectImageUpload = async (e, id) => {
        if (e.target.files.length > 0) {
            const base64 = await getBase64(e.target.files[0]);
            uploadedProjectImages[id] = base64;
            const row = document.querySelector(`#db-projects-list .db-item-form[data-id="${id}"]`);
            if (row) {
                const previewImg = row.querySelector('.proj-img-preview');
                if (previewImg) previewImg.src = base64;
            }
        }
    };

    window.addDbProjectItem = () => {
        const nextId = 'new_' + Date.now();
        addDbProjectRow(nextId);
    };

    // Skills List Populator
    const populateSkillsList = () => {
        const listContainer = document.getElementById('db-skills-list');
        listContainer.innerHTML = '';
        
        // Scan literature skills
        const litItems = document.querySelectorAll('#skills-list-literature .skill-item');
        litItems.forEach((item, idx) => {
            const nameEn = item.querySelector('.skill-info .lang-en').textContent.trim();
            const nameHi = item.querySelector('.skill-info .lang-hi').textContent.trim();
            const percent = item.querySelector('.skill-info span:last-child').textContent.replace('%', '').trim();
            addDbSkillRow('lit_' + idx, nameEn, nameHi, percent, 'literature');
        });

        // Scan design skills
        const designItems = document.querySelectorAll('#skills-list-design .skill-item');
        designItems.forEach((item, idx) => {
            const nameEn = item.querySelector('.skill-info .lang-en').textContent.trim();
            const nameHi = item.querySelector('.skill-info .lang-hi').textContent.trim();
            const percent = item.querySelector('.skill-info span:last-child').textContent.replace('%', '').trim();
            addDbSkillRow('design_' + idx, nameEn, nameHi, percent, 'design');
        });
    };

    const addDbSkillRow = (id, nameEn='', nameHi='', percent='90', category='literature') => {
        const container = document.getElementById('db-skills-list');
        const formDiv = document.createElement('div');
        formDiv.className = 'db-item-form';
        formDiv.dataset.id = id;

        formDiv.innerHTML = `
            <button class="db-delete-btn" onclick="this.parentElement.remove()" title="Delete Skill"><i class="fa-solid fa-trash"></i></button>
            <div class="form-row" style="margin-bottom: 0.5rem; display: flex; gap: 1rem;">
                <div class="form-group" style="flex: 1;">
                    <label>Skill Name (English)</label>
                    <input type="text" class="skill-name-en" value="${nameEn}" style="width: 100%;">
                </div>
                <div class="form-group" style="flex: 1;">
                    <label>Skill Name (Hindi)</label>
                    <input type="text" class="skill-name-hi" value="${nameHi}" style="width: 100%;">
                </div>
            </div>
            <div class="form-row" style="display: flex; gap: 1rem;">
                <div class="form-group" style="flex: 1;">
                    <label>Proficiency Percentage (e.g. 95)</label>
                    <input type="number" class="skill-percent" min="0" max="100" value="${percent}" style="width: 100%;">
                </div>
                <div class="form-group" style="flex: 1;">
                    <label>Category Group</label>
                    <select class="skill-cat" style="width: 100%;">
                        <option value="literature" ${category === 'literature' ? 'selected' : ''}>Literature & Editorial</option>
                        <option value="design" ${category === 'design' ? 'selected' : ''}>Visual Art & Design</option>
                    </select>
                </div>
            </div>
        `;
        container.appendChild(formDiv);
    };

    window.addDbSkillItem = () => {
        const nextId = 'new_skill_' + Date.now();
        addDbSkillRow(nextId);
    };

    // Gallery List Populator
    const populateGalleryList = () => {
        const listContainer = document.getElementById('db-gallery-list');
        listContainer.innerHTML = '';
        const items = document.querySelectorAll('.gallery-slide');
        
        items.forEach((item, idx) => {
            const imgEl = item.querySelector('.gallery-img');
            const img = imgEl ? imgEl.getAttribute('src') : '';
            const capEn = item.querySelector('.gallery-caption .lang-en').textContent.trim();
            const capHi = item.querySelector('.gallery-caption .lang-hi').textContent.trim();
            
            addDbGalleryRow(idx, img, capEn, capHi);
        });
    };

    const addDbGalleryRow = (id, img='', capEn='', capHi='') => {
        const container = document.getElementById('db-gallery-list');
        const formDiv = document.createElement('div');
        formDiv.className = 'db-item-form';
        formDiv.dataset.id = id;

        uploadedGalleryImages[id] = img;

        formDiv.innerHTML = `
            <button class="db-delete-btn" onclick="deleteGalleryRow(this, '${id}')" title="Delete Slide"><i class="fa-solid fa-trash"></i></button>
            <div class="form-row" style="margin-bottom: 0.5rem; display: flex; gap: 1rem; align-items: center;">
                <div class="form-group" style="flex: 1;">
                    <label>Gallery Image</label>
                    <input type="file" class="gal-img-input" accept="image/*" onchange="trackGalleryImageUpload(event, '${id}')" style="width: 100%;">
                </div>
                <div style="display: flex; flex-direction: column; align-items: center; gap: 0.25rem; flex-shrink: 0; margin-top: 1rem;">
                    <div class="gal-img-preview-container" style="width: 60px; height: 60px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); overflow: hidden; background: #000;">
                        <img class="gal-img-preview" src="${img || 'profile.png'}" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                    <button type="button" class="btn btn-secondary btn-sm db-gal-remove-btn" onclick="clearGalleryImage('${id}')" style="padding: 0.15rem 0.4rem; font-size: 0.7rem; border-color: #ef4444; color: #ef4444; margin-top: 0.25rem; border-radius: var(--radius-sm); ${img ? 'display: block;' : 'display: none;'}">Remove Photo</button>
                </div>
            </div>
            <div class="form-row" style="display: flex; gap: 1rem;">
                <div class="form-group" style="flex: 1;">
                    <label>Caption (English)</label>
                    <input type="text" class="gal-cap-en" value="${capEn}" style="width: 100%;">
                </div>
                <div class="form-group" style="flex: 1;">
                    <label>Caption (Hindi)</label>
                    <input type="text" class="gal-cap-hi" value="${capHi}" style="width: 100%;">
                </div>
            </div>
        `;
        container.appendChild(formDiv);
    };

    window.deleteGalleryRow = (btn, id) => {
        btn.parentElement.remove();
        delete uploadedGalleryImages[id];
    };

    window.clearGalleryImage = (id) => {
        uploadedGalleryImages[id] = '';
        const row = document.querySelector(`#db-gallery-list .db-item-form[data-id="${id}"]`);
        if (row) {
            const previewImg = row.querySelector('.gal-img-preview');
            if (previewImg) previewImg.src = 'profile.png';
            const removeBtn = row.querySelector('.db-gal-remove-btn');
            if (removeBtn) removeBtn.style.display = 'none';
        }
    };

    window.trackGalleryImageUpload = async (e, id) => {
        if (e.target.files.length > 0) {
            const base64 = await getBase64(e.target.files[0]);
            uploadedGalleryImages[id] = base64;
            const row = document.querySelector(`#db-gallery-list .db-item-form[data-id="${id}"]`);
            if (row) {
                const previewImg = row.querySelector('.gal-img-preview');
                if (previewImg) previewImg.src = base64;
                const removeBtn = row.querySelector('.db-gal-remove-btn');
                if (removeBtn) removeBtn.style.display = 'block';
            }
        }
    };

    window.addDbGalleryItem = () => {
        const nextId = 'new_' + Date.now();
        addDbGalleryRow(nextId);
    };

    // Save All Data to local storage and update DOM
    window.saveAdminData = () => {
        const name = document.getElementById('db-profile-name').value.trim();
        const email = document.getElementById('db-profile-email').value.trim();
        const addrEn = document.getElementById('db-profile-addr-en').value.trim();
        const addrHi = document.getElementById('db-profile-addr-hi').value.trim();

        // Hero Content
        const heroWelcomeEn = document.getElementById('db-hero-welcome-en').value.trim();
        const heroWelcomeHi = document.getElementById('db-hero-welcome-hi').value.trim();
        const heroTitleEn = document.getElementById('db-hero-title-en').value.trim();
        const heroTitleHi = document.getElementById('db-hero-title-hi').value.trim();
        const heroDescEn = document.getElementById('db-hero-desc-en').value.trim();
        const heroDescHi = document.getElementById('db-hero-desc-hi').value.trim();
        const heroQuoteEn = document.getElementById('db-hero-quote-en').value.trim();
        const heroQuoteHi = document.getElementById('db-hero-quote-hi').value.trim();

        // About info meta
        const aboutUni = document.getElementById('db-about-university').value.trim();
        const aboutIntEn = document.getElementById('db-about-interests-en').value.trim();
        const aboutIntHi = document.getElementById('db-about-interests-hi').value.trim();

        // Social links
        const socialInstagram = document.getElementById('db-social-instagram').value.trim();
        const socialLinkedIn = document.getElementById('db-social-linkedin').value.trim();

        // Bio Paragraphs
        const bioEn = [];
        const bioHi = [];
        for (let i = 1; i <= 5; i++) {
            const valEn = document.getElementById(`db-bio-en-${i}`).value.trim();
            if (valEn) bioEn.push(valEn);
            const valHi = document.getElementById(`db-bio-hi-${i}`).value.trim();
            if (valHi) bioHi.push(valHi);
        }

        // Skills List
        const skillItems = [];
        document.querySelectorAll('#db-skills-list .db-item-form').forEach(row => {
            skillItems.push({
                nameEn: row.querySelector('.skill-name-en').value.trim(),
                nameHi: row.querySelector('.skill-name-hi').value.trim(),
                percent: row.querySelector('.skill-percent').value.trim(),
                category: row.querySelector('.skill-cat').value
            });
        });

        // Timeline items
        const timelineItems = [];
        document.querySelectorAll('#db-timeline-list .db-item-form').forEach(row => {
            timelineItems.push({
                dateEn: row.querySelector('.timeline-date-en').value.trim(),
                dateHi: row.querySelector('.timeline-date-hi').value.trim(),
                titleEn: row.querySelector('.timeline-title-en').value.trim(),
                titleHi: row.querySelector('.timeline-title-hi').value.trim(),
                descEn: row.querySelector('.timeline-desc-en').value.trim(),
                descHi: row.querySelector('.timeline-desc-hi').value.trim()
            });
        });

        // Projects
        const projectItems = [];
        document.querySelectorAll('#db-projects-list .db-item-form').forEach(row => {
            const id = row.dataset.id;
            projectItems.push({
                titleEn: row.querySelector('.proj-title-en').value.trim(),
                titleHi: row.querySelector('.proj-title-hi').value.trim(),
                cat: row.querySelector('.proj-cat').value,
                img: uploadedProjectImages[id] || '',
                linkText: row.querySelector('.proj-link-text').value.trim(),
                linkUrl: row.querySelector('.proj-link-url').value.trim(),
                link2Text: row.querySelector('.proj-link-text-2').value.trim(),
                link2Url: row.querySelector('.proj-link-url-2').value.trim(),
                descEn: row.querySelector('.proj-desc-en').value.trim(),
                descHi: row.querySelector('.proj-desc-hi').value.trim()
            });
        });

        // Gallery
        const galleryItemsData = [];
        document.querySelectorAll('#db-gallery-list .db-item-form').forEach(row => {
            const id = row.dataset.id;
            galleryItemsData.push({
                img: uploadedGalleryImages[id] || '',
                capEn: row.querySelector('.gal-cap-en').value.trim(),
                capHi: row.querySelector('.gal-cap-hi').value.trim()
            });
        });

        // Join Us Banner Configuration
        const joinTitleEn = document.getElementById('db-join-title-en').value.trim();
        const joinTitleHi = document.getElementById('db-join-title-hi').value.trim();
        const joinDescEn = document.getElementById('db-join-desc-en').value.trim();
        const joinDescHi = document.getElementById('db-join-desc-hi').value.trim();
        const joinBtnTextEn = document.getElementById('db-join-btn-text-en').value.trim();
        const joinBtnTextHi = document.getElementById('db-join-btn-text-hi').value.trim();
        const joinBtnUrl = document.getElementById('db-join-btn-url').value.trim();

        const state = {
            name,
            email,
            addrEn,
            addrHi,
            profileImg: profileImageBase64 || document.querySelector('.hero-profile-img')?.getAttribute('src') || 'profile.png',
            bioEn,
            bioHi,
            heroWelcomeEn,
            heroWelcomeHi,
            heroTitleEn,
            heroTitleHi,
            heroDescEn,
            heroDescHi,
            heroQuoteEn,
            heroQuoteHi,
            aboutUni,
            aboutIntEn,
            aboutIntHi,
            socialInstagram,
            socialLinkedIn,
            skillItems,
            timelineItems,
            projectItems,
            galleryItemsData,
            joinTitleEn,
            joinTitleHi,
            joinDescEn,
            joinDescHi,
            joinBtnTextEn,
            joinBtnTextHi,
            joinBtnUrl
        };

        // Save state to local storage
        localStorage.setItem('portfolio-admin-state', JSON.stringify(state));

        // Apply changes to DOM
        applyStateToDOM(state);

        alert('Changes applied successfully! Remember to download the updated HTML from Settings tab to make it permanent.');
        window.closeAdminDashboard();
    };

    // Apply serialized state to DOM elements
    const applyStateToDOM = (state) => {
        // Name
        const nameEls = document.querySelectorAll('.logo');
        nameEls.forEach(el => {
            if (el.classList.contains('logo')) el.textContent = state.name;
        });

        // Hero taglines
        const welcomeEnEl = document.querySelector('.hero-welcome.lang-en');
        if (welcomeEnEl && state.heroWelcomeEn) welcomeEnEl.textContent = state.heroWelcomeEn;
        const welcomeHiEl = document.querySelector('.hero-welcome.lang-hi');
        if (welcomeHiEl && state.heroWelcomeHi) welcomeHiEl.textContent = state.heroWelcomeHi;

        // Hero Titles
        const heroTitleEnEl = document.querySelector('.hero-title.lang-en');
        if (heroTitleEnEl && state.heroTitleEn) heroTitleEnEl.innerHTML = state.heroTitleEn;
        const heroTitleHiEl = document.querySelector('.hero-title.lang-hi');
        if (heroTitleHiEl && state.heroTitleHi) heroTitleHiEl.innerHTML = state.heroTitleHi;

        // Hero Subtitle / Intro
        const heroDescEnEl = document.querySelector('.hero-subtitle.lang-en');
        if (heroDescEnEl && state.heroDescEn) heroDescEnEl.textContent = state.heroDescEn;
        const heroDescHiEl = document.querySelector('.hero-subtitle.lang-hi');
        if (heroDescHiEl && state.heroDescHi) heroDescHiEl.textContent = state.heroDescHi;

        // Hero Quote
        const quoteEnEl = document.querySelector('.hero-quote.lang-en p');
        if (quoteEnEl && state.heroQuoteEn) quoteEnEl.textContent = state.heroQuoteEn;
        const quoteHiEl = document.querySelector('.hero-quote.lang-hi p');
        if (quoteHiEl && state.heroQuoteHi) quoteHiEl.textContent = state.heroQuoteHi;

        // About Info Meta (University & Interests)
        const uniValEl = document.getElementById('about-uni-value');
        if (uniValEl && state.aboutUni) uniValEl.textContent = state.aboutUni;
        const intEnEl = document.getElementById('about-interests-en');
        if (intEnEl && state.aboutIntEn) intEnEl.textContent = state.aboutIntEn;
        const intHiEl = document.getElementById('about-interests-hi');
        if (intHiEl && state.aboutIntHi) intHiEl.textContent = state.aboutIntHi;

        // Social Links
        document.querySelectorAll('.social-links a[aria-label="Instagram"]').forEach(el => {
            if (state.socialInstagram) el.setAttribute('href', state.socialInstagram);
        });
        document.querySelectorAll('.social-links a[aria-label="LinkedIn"]').forEach(el => {
            if (state.socialLinkedIn) el.setAttribute('href', state.socialLinkedIn);
        });

        // Join Us Banner
        const joinTitleEnEl = document.querySelector('.join-banner .join-title.lang-en');
        if (joinTitleEnEl && state.joinTitleEn) joinTitleEnEl.textContent = state.joinTitleEn;
        const joinTitleHiEl = document.querySelector('.join-banner .join-title.lang-hi');
        if (joinTitleHiEl && state.joinTitleHi) joinTitleHiEl.textContent = state.joinTitleHi;
        const joinDescEnEl = document.querySelector('.join-banner .join-desc.lang-en');
        if (joinDescEnEl && state.joinDescEn) joinDescEnEl.textContent = state.joinDescEn;
        const joinDescHiEl = document.querySelector('.join-banner .join-desc.lang-hi');
        if (joinDescHiEl && state.joinDescHi) joinDescHiEl.textContent = state.joinDescHi;
        const joinBtnEl = document.getElementById('join-cta-btn');
        if (joinBtnEl) {
            if (state.joinBtnUrl) joinBtnEl.setAttribute('href', state.joinBtnUrl);
            const spanEn = joinBtnEl.querySelector('.lang-en');
            if (spanEn && state.joinBtnTextEn) spanEn.textContent = state.joinBtnTextEn;
            const spanHi = joinBtnEl.querySelector('.lang-hi');
            if (spanHi && state.joinBtnTextHi) spanHi.textContent = state.joinBtnTextHi;
        }

        const footerTextEn = document.querySelector('.footer .lang-en');
        if (footerTextEn) footerTextEn.innerHTML = `&copy; 2026 ${state.name}. All Rights Reserved.`;
        const footerTextHi = document.querySelector('.footer .lang-hi');
        if (footerTextHi) footerTextHi.innerHTML = `&copy; 2026 ${state.name}। सर्वाधिकार सुरक्षित।`;

        // Profile Picture
        const profilePics = document.querySelectorAll('.hero-profile-img');
        profilePics.forEach(pic => pic.setAttribute('src', state.profileImg));

        // Email
        const emailLink = document.querySelector('.info-strip-item a[href^="mailto:"]');
        if (emailLink) {
            emailLink.setAttribute('href', `mailto:${state.email}`);
            emailLink.textContent = state.email;
        }

        // Addresses
        const addrEnEl = document.querySelector('.info-strip-item .detail-value.lang-en');
        if (addrEnEl) addrEnEl.textContent = state.addrEn;
        const addrHiEl = document.querySelector('.info-strip-item .detail-value.lang-hi');
        if (addrHiEl) addrHiEl.textContent = state.addrHi;

        // Biography
        const bioCard = document.querySelector('.about-info-card');
        if (bioCard) {
            const paragraphs = bioCard.querySelectorAll('p');
            paragraphs.forEach(p => p.remove());

            const infoMeta = bioCard.querySelector('.info-meta');
            
            state.bioEn.forEach(para => {
                const p = document.createElement('p');
                p.className = 'lang-en';
                p.textContent = para;
                if (infoMeta) bioCard.insertBefore(p, infoMeta);
                else bioCard.appendChild(p);
            });
            state.bioHi.forEach(para => {
                const p = document.createElement('p');
                p.className = 'lang-hi';
                p.textContent = para;
                if (infoMeta) bioCard.insertBefore(p, infoMeta);
                else bioCard.appendChild(p);
            });
        }

        // Rebuild Skills
        const skillsLitContainer = document.getElementById('skills-list-literature');
        const skillsDesignContainer = document.getElementById('skills-list-design');
        
        if (skillsLitContainer && skillsDesignContainer && state.skillItems) {
            skillsLitContainer.innerHTML = '';
            skillsDesignContainer.innerHTML = '';

            state.skillItems.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'skill-item';
                itemDiv.innerHTML = `
                    <div class="skill-info">
                        <span class="lang-en">${item.nameEn}</span>
                        <span class="lang-hi">${item.nameHi}</span>
                        <span>${item.percent}%</span>
                    </div>
                    <div class="skill-progress-bar">
                        <div class="skill-progress" style="width: ${item.percent}%"></div>
                    </div>
                `;
                if (item.category === 'literature') {
                    skillsLitContainer.appendChild(itemDiv);
                } else {
                    skillsDesignContainer.appendChild(itemDiv);
                }
            });
        }

        // Rebuild Timeline
        const timelineContainer = document.querySelector('.timeline');
        if (timelineContainer) {
            timelineContainer.innerHTML = '';
            state.timelineItems.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'timeline-item';
                itemDiv.innerHTML = `
                    <div class="timeline-dot"></div>
                    <div class="timeline-date">
                        <span class="lang-en">${item.dateEn}</span>
                        <span class="lang-hi">${item.dateHi}</span>
                    </div>
                    <div class="timeline-content glass-card">
                        <h3 class="timeline-title lang-en">${item.titleEn}</h3>
                        <h3 class="timeline-title lang-hi">${item.titleHi}</h3>
                        ${item.descEn ? `<p class="lang-en">${item.descEn}</p>` : ''}
                        ${item.descHi ? `<p class="lang-hi">${item.descHi}</p>` : ''}
                    </div>
                `;
                timelineContainer.appendChild(itemDiv);
            });
        }

        // Rebuild Projects
        const projectsContainer = document.querySelector('.projects-grid');
        if (projectsContainer) {
            projectsContainer.innerHTML = '';
            state.projectItems.forEach(item => {
                const cardDiv = document.createElement('div');
                cardDiv.className = 'project-card glass-card';
                cardDiv.dataset.category = item.cat;

                let linksHtml = '';
                if (item.linkUrl) {
                    linksHtml += `<a href="${item.linkUrl}" target="_blank" class="btn btn-secondary btn-sm"><i class="fa-solid fa-earth-americas"></i> ${item.linkText || 'Live Link'}</a>`;
                }
                if (item.link2Url) {
                    linksHtml += `<a href="${item.link2Url}" target="_blank" class="btn btn-secondary btn-sm" style="margin-left: 0.5rem;"><i class="fa-solid fa-file-pdf"></i> ${item.link2Text || 'Document'}</a>`;
                }

                cardDiv.innerHTML = `
                    <div class="project-img-wrapper">
                        <img src="${item.img || 'profile.png'}" alt="${item.titleEn}" class="project-img">
                    </div>
                    <div class="project-info">
                        <span class="project-category lang-en">${item.cat === 'editorial' ? 'Editorial & Layout' : 'Visual Art & Design'}</span>
                        <span class="project-category lang-hi">${item.cat === 'editorial' ? 'संपादकीय एवं लेआउट' : 'विजुअल आर्ट एवं डिज़ाइन'}</span>
                        <h3 class="project-card-title lang-en">${item.titleEn}</h3>
                        <h3 class="project-card-title lang-hi">${item.titleHi}</h3>
                        <p class="project-desc lang-en">${item.descEn}</p>
                        <p class="project-desc lang-hi">${item.descHi}</p>
                        <div class="project-links">
                            ${linksHtml}
                        </div>
                    </div>
                `;
                projectsContainer.appendChild(cardDiv);
            });
        }

        // Rebuild Gallery Carousel Slides
        const sliderWrapper = document.querySelector('.gallery-slider-wrapper');
        if (sliderWrapper) {
            sliderWrapper.innerHTML = '';
            
            let slidesHtml = '';
            let dotsHtml = '';
            
            state.galleryItemsData.forEach((item, idx) => {
                slidesHtml += `
                    <div class="gallery-slide fade">
                        <div class="gallery-item glass-card" onclick="openLightbox(${idx})">
                            <div class="gallery-img-wrapper">
                                <img src="${item.img || 'profile.png'}" alt="${item.capEn}" class="gallery-img">
                                <div class="gallery-hover-overlay">
                                    <span class="gallery-hover-icon"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
                                </div>
                            </div>
                            <div class="gallery-caption">
                                <span class="lang-en">${item.capEn}</span>
                                <span class="lang-hi">${item.capHi}</span>
                            </div>
                        </div>
                    </div>
                `;
                dotsHtml += `<span class="slider-dot ${idx === 0 ? 'active' : ''}" onclick="setSlide(${idx})"></span>`;
            });

            sliderWrapper.innerHTML = `
                <div class="gallery-slider-container">
                    ${slidesHtml}
                    <!-- Slider Navigation Buttons -->
                    <button class="slider-btn prev-btn" onclick="moveSlide(-1)" aria-label="Previous slide">&#10094;</button>
                    <button class="slider-btn next-btn" onclick="moveSlide(1)" aria-label="Next slide">&#10095;</button>
                </div>
                <!-- Slide Indicators / Dots -->
                <div class="slider-dots">
                    ${dotsHtml}
                </div>
            `;

            // Reset carousel arrays & indices and re-scan DOM items
            scanGalleryItems();
            
            // Re-initialize active states for slider
            const localSlides = document.querySelectorAll('.gallery-slide');
            const localDots = document.querySelectorAll('.slider-dot');
            if (localSlides.length > 0) {
                localSlides.forEach(slide => slide.classList.remove('active-slide'));
                localDots.forEach(dot => dot.classList.remove('active'));
                localSlides[0].classList.add('active-slide');
                if (localDots[0]) localDots[0].classList.add('active');
            }

            // Re-initialize Touch Swipe gesture listeners on the new slider container
            const localSliderContainer = document.querySelector('.gallery-slider-container');
            if (localSliderContainer) {
                let localTouchStartX = 0;
                let localTouchEndX = 0;

                localSliderContainer.addEventListener('touchstart', (e) => {
                    localTouchStartX = e.changedTouches[0].screenX;
                }, { passive: true });

                localSliderContainer.addEventListener('touchend', (e) => {
                    localTouchEndX = e.changedTouches[0].screenX;
                    const swipeThreshold = 50;
                    if (localTouchEndX < localTouchStartX - swipeThreshold) {
                        window.moveSlide(1);
                    } else if (localTouchEndX > localTouchStartX + swipeThreshold) {
                        window.moveSlide(-1);
                    }
                }, { passive: true });
            }
        }

        // Apply active language view
        const currentLang = localStorage.getItem('portfolio-lang') || 'en';
        setLanguage(currentLang);
    };

    // Reset back to hardcoded index.html content
    window.resetDbToDefaults = () => {
        if (confirm('Are you sure you want to discard all admin changes and reset to the original default static page?')) {
            localStorage.removeItem('portfolio-admin-state');
            location.reload();
        }
    };

    // Export HTML baking engine
    window.exportHtmlFile = () => {
        // Clone current live document
        const cloneDoc = document.cloneNode(true);

        // Remove admin portal interface nodes from output
        const adminBtn = cloneDoc.getElementById('admin-trigger');
        if (adminBtn) adminBtn.remove();
        const loginM = cloneDoc.getElementById('admin-login-modal');
        if (loginM) loginM.remove();
        const dashM = cloneDoc.getElementById('admin-dashboard-modal');
        if (dashM) dashM.remove();

        // Clear active styles/classes that were dynamically set
        cloneDoc.body.classList.remove('admin-active');
        
        // Remove active state from lightbox modal if open
        const lightboxM = cloneDoc.getElementById('lightbox');
        if (lightboxM) {
            lightboxM.classList.remove('active');
            lightboxM.style.display = 'none';
        }
        cloneDoc.body.style.overflow = '';

        // Generate download stream
        const htmlText = '<!DOCTYPE html>\n' + cloneDoc.documentElement.outerHTML;
        const blob = new Blob([htmlText], { type: 'text/html;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'index.html';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Auto-load state on start if found
    const savedAdminState = localStorage.getItem('portfolio-admin-state');
    if (savedAdminState) {
        try {
            const parsedState = JSON.parse(savedAdminState);
            applyStateToDOM(parsedState);
        } catch (e) {
            console.error('Failed to load saved admin state:', e);
        }
    }
});
