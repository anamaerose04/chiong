/**
 * Freelancer Portfolio Website - JavaScript
 * Frontend functionality with animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functionality
    initLoadingScreen();
    initSmoothScrolling();
    initMobileMenu();
    initContactForm();
    initScrollReveal();
    initParallax();
    initNavbarEffect();
    initPortfolioFilter();
});

/**
 * Loading Screen
 * Hide loading screen after page load
 */
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    const hideLoadingScreen = () => {
        if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                if (loadingScreen) {
                    loadingScreen.style.display = 'none';
                }
            }, 500);
        }
    };
    
    // Hide immediately since DOM is already loaded
    hideLoadingScreen();
    
    // Also set a fallback timeout
    setTimeout(hideLoadingScreen, 2000);
}

/**
 * Smooth Scrolling for Navigation Links
 * Provides smooth animation when clicking nav links
 */
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-links a, .cta-button');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu when clicking a link
                closeMobileMenu();
            }
        });
    });
}

/**
 * Mobile Menu Toggle
 * Handle hamburger menu for mobile devices
 */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            // Toggle active class
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when a nav item is clicked (mobile)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }
}


/**
 * Close Mobile Menu
 */
function closeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (navLinks) {
        navLinks.classList.remove('active');
    }
    if (hamburger) {
        hamburger.classList.remove('active');
    }
}

/**
 * Contact Form Handling
 * Redirect to Gmail compose with form data
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Client-side validation
            const validationError = validateForm({name, email, message});
            if (validationError) {
                showAlert(validationError, 'error');
                return;
            }
            
            // Construct the message body
            const emailBody = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;
            
            // Construct Gmail compose URL
            const gmailUrl = `https://mail.google.com/mail/?view=cm&to=joemariechiong2018@gmail.com&su=New%20Message%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(emailBody)}`;
            
            // Open Gmail in a new tab
            window.open(gmailUrl, '_blank');
            
            // Show success message
            showAlert('Redirecting to Gmail... Please send the composed message.', 'success');
            
            // Clear form
            contactForm.reset();
        });
    }
}

/**
 * Validate Form Data
 * @param {Object} formData - Form data object
 * @returns {string|null} Error message or null if valid
 */
function validateForm(formData) {
    // Check required fields
    if (!formData.name) {
        return 'Please enter your name';
    }
    
    if (!formData.email) {
        return 'Please enter your email';
    }
    
    if (!formData.message) {
        return 'Please enter a message';
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        return 'Please enter a valid email address';
    }
    
    // Validate name length
    if (formData.name.length < 2) {
        return 'Name must be at least 2 characters';
    }
    
    // Validate message length
    if (formData.message.length < 10) {
        return 'Message must be at least 10 characters';
    }
    
    return null;
}

/**
 * Show Alert Message
 * Display feedback to user
 * @param {string} message - Message to display
 * @param {string} type - Message type (success or error)
 */
function showAlert(message, type) {
    // Remove existing alert if any
    const existingAlert = document.querySelector('.alert-message');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert-message alert-${type}`;
    alert.textContent = message;
    alert.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        padding: 1rem 2rem;
        border-radius: 5px;
        font-weight: 500;
        z-index: 1001;
        animation: slideIn 0.3s ease;
        ${type === 'success' 
            ? 'background: #3fb950; color: #0d1117;' 
            : 'background: #f85149; color: #0d1117;'}
    `;
    
    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                top: -50px;
                opacity: 0;
            }
            to {
                top: 80px;
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(alert);
    
    // Remove alert after 5 seconds
    setTimeout(() => {
        alert.remove();
        style.remove();
    }, 5000);
}

/**
 * Navbar Scroll Effect
 * Add shadow to navbar when scrolling
 */
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    }
});

/**
 * Active Navigation Link on Scroll
 * Highlight current section in navigation
 */
function initActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Initialize active navigation on scroll
initActiveNavOnScroll();

/**
 * Video Modal Functionality
 * Handle video modal opening and closing
 */
function initVideoModal() {
    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('videoModalPlayer');
    const modalSource = document.getElementById('videoModalSource');
    const modalClose = document.getElementById('videoModalClose');
    const modalOverlay = document.getElementById('videoModalOverlay');

    // Open modal when clicking project card or play overlay
    document.querySelectorAll('.project-card[data-video]').forEach(card => {
        const playOverlay = card.querySelector('.play-overlay');
        
        const openVideo = () => {
            let videoSrc = card.getAttribute('data-video') || '';

            const normalizeYouTube = (src) => {
                // Accept: embed, watch, shorts, youtu.be
                const isEmbed = /^https?:\/\/(www\.)?youtube\.com\/embed\//i.test(src);
                if (isEmbed) return src;

                const isWatch = /^https?:\/\/(www\.)?youtube\.com\/watch\?/i.test(src);
                if (isWatch) {
                    const u = new URL(src);
                    const id = u.searchParams.get('v');
                    return id ? `https://www.youtube.com/embed/${id}` : src;
                }

                const isShorts = /^https?:\/\/(www\.)?youtube\.com\/shorts\//i.test(src);
                if (isShorts) {
                    const u = new URL(src);
                    const id = u.pathname.split('/').filter(Boolean).pop();
                    return id ? `https://www.youtube.com/embed/${id}` : src;
                }

                const isYoutuBe = /^https?:\/\/(www\.)?youtu\.be\//i.test(src);
                if (isYoutuBe) {
                    const u = new URL(src);
                    const id = u.pathname.split('/').filter(Boolean).pop();
                    return id ? `https://www.youtube.com/embed/${id}` : src;
                }

                return src;
            };

            // Normalize YouTube URLs to embed URLs (more likely to work)
            if (/youtube\.com|youtu\.be/i.test(videoSrc)) {
                videoSrc = normalizeYouTube(videoSrc);
            }

            // If it's an embed-able URL, load in iframe
            const shouldUseIframe = /^https?:\/\//i.test(videoSrc) && !videoSrc.toLowerCase().endsWith('.mp4');

            // Remove iframe if any
            const existingIframe = modal.querySelector('iframe');
            if (existingIframe) existingIframe.remove();

            if (shouldUseIframe) {
                // Hide the <video> element and show iframe embed.
                modalVideo.style.display = 'none';

                const iframe = document.createElement('iframe');
                iframe.src = videoSrc;
                iframe.title = 'Embedded video player';
                iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
                iframe.allowFullscreen = true;
                iframe.loading = 'lazy';

                const videoResponsive = modal.querySelector('.video-responsive');
                videoResponsive.appendChild(iframe);
                modal.classList.add('active');

                document.body.style.overflow = 'hidden';
                return;
            }

            // Otherwise treat as direct MP4
            const existingIframe2 = modal.querySelector('iframe');
            if (existingIframe2) existingIframe2.remove();

            modalVideo.style.display = '';
            modalSource.src = videoSrc;
            modalVideo.load();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        };
        
        // Add click listeners to card
        card.addEventListener('click', openVideo);
        if (playOverlay) {
            playOverlay.style.cursor = 'pointer';
        }
    });

    // Close modal functions
    const closeModal = () => {
        modal.classList.remove('active');

        try {
            modalVideo.pause();
        } catch (_) {}
        modalSource.src = '';
        modalVideo.style.display = '';

        const existingIframe = modal.querySelector('iframe');
        if (existingIframe) existingIframe.remove();

        document.body.style.overflow = 'auto';
    };

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}


// Initialize video modal
initVideoModal();

/**
 * Scroll Reveal Animation
 * Elements fade in when scrolling into view
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-bottom, .reveal-blur, .reveal-rotate');
    
    if (!revealElements.length) return;
    
    // Use Intersection Observer for better performance
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => observer.observe(el));
    
    // Initial check for elements already in viewport on page load
    setTimeout(() => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                el.classList.add('active');
            }
        });
    }, 100);
}

/**
 * Parallax Effect
 * Background moves slower than foreground
 */
function initParallax() {
    const blobs = document.querySelectorAll('.blob');
    
    if (!blobs.length) return;
    
    let scrollY = 0;
    
    const updateParallax = () => {
        scrollY = window.scrollY;
        
        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 0.1;
            blob.style.transform = `translateY(${scrollY * speed}px)`;
        });
        
        requestAnimationFrame(updateParallax);
    };
    
    updateParallax();
}

/**
 * Navbar Effect
 * Navbar animation on scroll
 */
function initNavbarEffect() {
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add background on scroll
        if (currentScroll > 50) {
            navbar.style.background = 'rgba(13, 17, 23, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(13, 17, 23, 0.95)';
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
}

/**
 * Portfolio Filter Controls
 * Simple toggle to show All / Landscape / Portrait groups
 */
function initPortfolioFilter() {
    const filters = document.querySelectorAll('.portfolio-filter');
    const landscapeGroup = document.getElementById('landscapeGroup');
    const portraitGroup = document.getElementById('portraitGroup');

    if (!filters.length || !landscapeGroup || !portraitGroup) return;

    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            filters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            if (filter === 'all') {
                landscapeGroup.style.display = '';
                portraitGroup.style.display = '';
            } else if (filter === 'landscape') {
                landscapeGroup.style.display = '';
                portraitGroup.style.display = 'none';
            } else if (filter === 'portrait') {
                landscapeGroup.style.display = 'none';
                portraitGroup.style.display = '';
            }
        });
    });

    // If no portrait items yet, keep the group visible but muted
    const portraitGrid = document.getElementById('portraitGrid');
    if (portraitGrid && portraitGrid.children.length === 0) {
        portraitGroup.style.opacity = '0.8';
    }
}
