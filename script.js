// Main JavaScript file for MTs Al Falahiyyah Rajeg website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initCommonFeatures();
    initMobileFeatures();
    initHamburgerMenu();
    initDarkModeToggle();
    
    // Initialize tooltips
    initTooltips();
    
    // Add loading animation to elements
    addLoadingAnimations();
});

// Common Features (Desktop & Mobile)
function initCommonFeatures() {
    initRealTimeClock();
    initSmoothScrolling();
    initAnimations();
    initFormValidation();
    initGalleryFilter();
    initImageLazyLoading();
    initPageSpecificFeatures();
}

// Mobile-Specific Features
function initMobileFeatures() {
    initMobileNavigation();
    initTouchGestures();
    initFormMobileOptimization();
    initImageOptimization();
    initConnectionDetection();
    initPerformanceMonitoring();
}

// Mobile Navigation with Touch Support
function initMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.main-nav');
    const body = document.body;
    
    if (hamburger && nav) {
        // Touch event for hamburger
        hamburger.addEventListener('touchstart', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            nav.classList.toggle('active');
            body.classList.toggle('menu-open');
        });
        
        // Click event as fallback
        hamburger.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            nav.classList.toggle('active');
            body.classList.toggle('menu-open');
        });
        
        // Close menu when clicking outside on mobile
        document.addEventListener('touchstart', function(e) {
            if (nav.classList.contains('active') && 
                !nav.contains(e.target) && 
                !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
                body.classList.remove('menu-open');
            }
        });
        
        // Close menu on nav link click
        const navLinks = nav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('touchstart', function() {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
                body.classList.remove('menu-open');
            });
        });
        
        // Add swipe gesture for mobile menu
        initMobileSwipeGestures(hamburger, nav, body);
    }
}

function initMobileSwipeGestures(hamburger, nav, body) {
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe left - close menu if open
            if (nav && nav.classList.contains('active')) {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
                body.classList.remove('menu-open');
            }
        }
        
        if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe right - open menu if closed
            if (nav && !nav.classList.contains('active')) {
                hamburger.classList.add('active');
                nav.classList.add('active');
                body.classList.add('menu-open');
            }
        }
    }
}

// Touch Gesture Support
function initTouchGestures() {
    // Add touch feedback to interactive elements
    const touchElements = document.querySelectorAll(
        '.btn-primary, .nav-link, .content-card, .gallery-item, .tip-item'
    );
    
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
        });
        
        element.addEventListener('touchend', function() {
            this.classList.remove('touch-active');
        });
        
        // Prevent long press context menu on mobile
        element.addEventListener('contextmenu', function(e) {
            if ('ontouchstart' in window) {
                e.preventDefault();
            }
        });
    });
    
    // Prevent zoom on double tap for buttons
    document.addEventListener('touchstart', function(e) {
        if (e.target.classList.contains('btn-primary') || 
            e.target.classList.contains('nav-link')) {
            e.preventDefault();
        }
    }, { passive: false });
}

// Form Optimization for Mobile
function initFormMobileOptimization() {
    const form = document.getElementById('school-registration-form');
    if (!form) return;
    
    // Show appropriate keyboard for input types
    const emailInput = form.querySelector('input[type="email"]');
    const telInput = form.querySelector('input[type="tel"]');
    const numberInput = form.querySelector('input[type="number"]');
    
    if (emailInput) {
        emailInput.setAttribute('autocapitalize', 'off');
        emailInput.setAttribute('autocorrect', 'off');
    }
    
    if (telInput) {
        telInput.setAttribute('inputmode', 'tel');
        telInput.setAttribute('pattern', '[0-9]*');
    }
    
    if (numberInput) {
        numberInput.setAttribute('inputmode', 'numeric');
    }
    
    // Focus management for better UX
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach((input, index) => {
        input.addEventListener('focus', function() {
            // Scroll input into view on focus (for mobile keyboards)
            setTimeout(() => {
                this.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        });
        
        // Add next/previous buttons for form navigation on mobile
        if (index < inputs.length - 1) {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter' && !this.matches('textarea')) {
                    e.preventDefault();
                    inputs[index + 1].focus();
                }
            });
        }
    });
}

// Image Optimization for Mobile
function initImageOptimization() {
    // Check if device is mobile
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Lazy load images
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            lazyImages.forEach(img => {
                img.classList.add('lazy-load');
                imageObserver.observe(img);
            });
        } else {
            // Fallback for older browsers
            lazyImages.forEach(img => {
                img.src = img.dataset.src;
            });
        }
        
        // Optimize image loading based on connection
        if ('connection' in navigator) {
            const connection = navigator.connection;
            
            if (connection.saveData || connection.effectiveType.includes('2g')) {
                // Load lower quality images for slow connections
                const images = document.querySelectorAll('img');
                images.forEach(img => {
                    const dataLowsrc = img.getAttribute('data-low-src');
                    if (dataLowsrc) {
                        img.src = dataLowsrc;
                    }
                });
            }
        }
    }
}

// Connection Detection
function initConnectionDetection() {
    const warningElement = document.createElement('div');
    warningElement.className = 'connection-warning';
    warningElement.innerHTML = '<i class="fas fa-wifi-slash"></i> Anda sedang offline. Beberapa fitur mungkin tidak tersedia.';
    document.body.appendChild(warningElement);
    
    window.addEventListener('online', updateConnectionStatus);
    window.addEventListener('offline', updateConnectionStatus);
    
    function updateConnectionStatus() {
        if (!navigator.onLine) {
            warningElement.style.display = 'block';
            document.body.classList.add('offline');
        } else {
            warningElement.style.display = 'none';
            document.body.classList.remove('offline');
        }
    }
    
    // Initial check
    updateConnectionStatus();
}

// Performance Monitoring for Mobile
function initPerformanceMonitoring() {
    // Only run on mobile devices
    if (window.innerWidth > 768) return;
    
    // Monitor page load performance
    window.addEventListener('load', function() {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        
        if (loadTime > 3000) {
            console.warn('Page load time is slow on mobile: ' + loadTime + 'ms');
            
            // Optionally show a message to users with slow connections
            if (loadTime > 5000 && 'connection' in navigator) {
                const connection = navigator.connection;
                if (connection.effectiveType.includes('2g') || connection.effectiveType.includes('slow-2g')) {
                    // You could show a tip about using the site on better connection
                }
            }
        }
    });
    
    // Monitor scrolling performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        
        // If scrolling is continuous, we might be dropping frames
        scrollTimeout = setTimeout(() => {
            // Scrolling stopped
            document.body.classList.remove('scrolling');
        }, 100);
        
        document.body.classList.add('scrolling');
    });
}

// Real-time clock function
function initRealTimeClock() {
    function updateRealTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        
        const formattedDate = now.toLocaleDateString('id-ID', options);
        const realTimeElements = document.querySelectorAll('#real-time, .real-time');
        
        realTimeElements.forEach(element => {
            if (element) {
                element.textContent = formattedDate;
            }
        });
    }
    
    // Update time every second
    setInterval(updateRealTime, 1000);
    updateRealTime(); // Initial call
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId.startsWith('#')) return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animation initialization
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible', 'fade-in');
                
                // Add staggered delay for cards
                if (entry.target.classList.contains('content-card') || 
                    entry.target.classList.contains('gallery-item') ||
                    entry.target.classList.contains('contact-item')) {
                    const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.content-card, .about-card, .vision-box, .mission-box, .contact-item, .gallery-item').forEach(element => {
        observer.observe(element);
    });
}

// Form validation
function initFormValidation() {
    const form = document.getElementById('school-registration-form');
    if (!form) return;
    
    const notification = document.getElementById('form-notification');
    
    // Set minimum date for birthdate (13-18 years ago)
    const birthdateInput = document.getElementById('birthdate');
    if (birthdateInput) {
        const today = new Date();
        const minDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
        const maxDate = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
        
        birthdateInput.min = minDate.toISOString().split('T')[0];
        birthdateInput.max = maxDate.toISOString().split('T')[0];
    }
    
    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple validation
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.classList.add('error');
            } else {
                field.classList.remove('error');
            }
        });
        
        // Check data accuracy checkbox
        const dataAccuracyCheckbox = document.getElementById('data-accuracy');
        if (dataAccuracyCheckbox && !dataAccuracyCheckbox.checked) {
            isValid = false;
            dataAccuracyCheckbox.parentElement.classList.add('error');
        } else if (dataAccuracyCheckbox) {
            dataAccuracyCheckbox.parentElement.classList.remove('error');
        }
        
        if (!isValid) {
            showNotification('Harap lengkapi semua bidang yang wajib diisi!', 'error');
            return;
        }
        
        // Simulate form submission with loading state
        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showNotification('Pendaftaran berhasil dikirim! Anda akan menerima email konfirmasi dalam waktu 1x24 jam.', 'success');
            
            // Reset form after successful submission
            setTimeout(() => {
                form.reset();
                if (notification) notification.style.display = 'none';
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 5000);
        }, 2000);
    });
    
    // Form reset handler
    form.addEventListener('reset', function() {
        if (notification) notification.style.display = 'none';
        const allInputs = form.querySelectorAll('input, select, textarea');
        allInputs.forEach(input => {
            input.classList.remove('error');
        });
        const checkbox = document.getElementById('data-accuracy');
        if (checkbox) checkbox.parentElement.classList.remove('error');
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value.trim()) {
                this.classList.remove('error');
                this.classList.add('success');
            } else {
                this.classList.remove('success');
            }
        });
        
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.classList.add('error');
            }
        });
    });
    
    // Function to show notifications
    function showNotification(message, type) {
        if (!notification) return;
        
        notification.textContent = message;
        notification.className = 'form-notification ' + type;
        notification.style.display = 'block';
        
        // Scroll to notification
        notification.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Auto-hide notification after 5 seconds
        setTimeout(() => {
            notification.style.display = 'none';
        }, 5000);
    }
}

// Gallery filter functionality
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterButtons.length === 0 || galleryItems.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Show/hide gallery items based on filter
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Lazy loading for images
function initImageLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('loading');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
            img.classList.add('loading');
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

// Dark Mode Toggle
function initDarkModeToggle() {
    const darkModeToggle = document.querySelector('.dark-mode-toggle-input');
    if (!darkModeToggle) return;
    
    // Check for saved dark mode preference
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        document.body.classList.add('dark-mode');
        darkModeToggle.checked = true;
    }
    
    darkModeToggle.addEventListener('change', function() {
        if (this.checked) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    });
}

// Page-specific features
function initPageSpecificFeatures() {
    // Current page highlighting
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.content-card, .info-card, .about-card, .contact-item, .gallery-item');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // Add typing effect to hero text on homepage
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
        const heroText = document.querySelector('.hero-text h2');
        if (heroText && heroText.textContent.includes('Selamat Datang')) {
            addTypingEffect(heroText);
        }
    }
}

// Typing effect for hero text
function addTypingEffect(element) {
    const text = element.textContent;
    element.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    setTimeout(typeWriter, 1000);
}

// Hamburger menu functionality
function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.main-nav');

    if (!hamburger || !nav) return;

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
        }
    });

    // Close menu when clicking on a nav link
    const navLinks = nav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
        });
    });
}

// Add loading animations
function addLoadingAnimations() {
    // Add pulse animation to CTA buttons
    const ctaButtons = document.querySelectorAll('.btn-primary, .online-form-link');
    ctaButtons.forEach(button => {
        button.classList.add('pulse');
        
        // Remove pulse on hover
        button.addEventListener('mouseenter', function() {
            this.classList.remove('pulse');
        });
        
        // Restart pulse after 5 seconds of no hover
        button.addEventListener('mouseleave', function() {
            setTimeout(() => {
                this.classList.add('pulse');
            }, 5000);
        });
    });
}

// Initialize tooltips
function initTooltips() {
    const elementsWithTooltip = document.querySelectorAll('[data-tooltip]');
    
    elementsWithTooltip.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltipText = this.getAttribute('data-tooltip');
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = tooltipText;
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
            tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
            
            this.tooltipElement = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this.tooltipElement) {
                this.tooltipElement.remove();
                this.tooltipElement = null;
            }
        });
    });
}

// Add CSS for tooltips and dark mode
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    /* Tooltip styles */
    .tooltip {
        position: fixed;
        background: var(--dark-color);
        color: white;
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 0.9rem;
        z-index: 10000;
        pointer-events: none;
        white-space: nowrap;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
    
    .tooltip:after {
        content: '';
        position: absolute;
        top: 100%;
        left: 50%;
        margin-left: -5px;
        border-width: 5px;
        border-style: solid;
        border-color: var(--dark-color) transparent transparent transparent;
    }
    
    /* Mobile touch feedback */
    .touch-active {
        transform: scale(0.98) !important;
        opacity: 0.9 !important;
    }
    
    /* Menu open state */
    body.menu-open {
        overflow: hidden;
    }
    
    /* Mobile connection warning */
    .connection-warning {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        background: var(--error-color);
        color: white;
        padding: 10px;
        text-align: center;
        z-index: 9998;
        display: none;
        font-size: 0.9rem;
    }
    
    .connection-warning i {
        margin-right: 8px;
    }
    
    /* Scrolling performance indicator */
    body.scrolling * {
        animation-play-state: paused !important;
    }
    
    /* Prevent text selection on interactive elements */
    .btn-primary, .nav-link {
        -webkit-user-select: none;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
    }
    
    /* Loading overlay for mobile */
    .loading-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        display: none;
    }
    
    .loading-overlay.active {
        display: flex;
    }
    
    /* Landscape specific */
    @media (max-width: 768px) and (orientation: landscape) {
        .main-nav {
            padding-top: 60px;
        }
        
        .hero-section {
            min-height: auto !important;
        }
    }
    
    /* Dark mode styles */
    .dark-mode .tooltip {
        background: var(--light-color);
        color: var(--dark-color);
    }
    
    .dark-mode .tooltip:after {
        border-color: var(--light-color) transparent transparent transparent;
    }
    
    .dark-mode-toggle {
        display: flex;
        align-items: center;
        margin-left: 20px;
    }
    
    .dark-mode-toggle-input {
        display: none;
    }
    
    .dark-mode-toggle-label {
        display: block;
        width: 60px;
        height: 30px;
        background: var(--primary-color);
        border-radius: 15px;
        position: relative;
        cursor: pointer;
    }
    
    .dark-mode-toggle-label i {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        font-size: 14px;
        color: white;
    }
    
    .dark-mode-toggle-label .fa-sun {
        left: 8px;
    }
    
    .dark-mode-toggle-label .fa-moon {
        right: 8px;
    }
    
    .dark-mode-toggle-ball {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 24px;
        height: 24px;
        background: white;
        border-radius: 50%;
        transition: transform 0.3s ease;
    }
    
    .dark-mode-toggle-input:checked + .dark-mode-toggle-label .dark-mode-toggle-ball {
        transform: translateX(30px);
    }
    
    /* Dark mode styles */
    body.dark-mode {
        background-color: #0f172a;
        color: #cbd5e1;
    }
    
    body.dark-mode .content-card,
    body.dark-mode .info-card,
    body.dark-mode .about-card,
    body.dark-mode .vision-box,
    body.dark-mode .mission-box,
    body.dark-mode .contact-item,
    body.dark-mode .gallery-item,
    body.dark-mode .touring-form,
    body.dark-mode .form-info,
    body.dark-mode .gallery-intro,
    body.dark-mode .form-intro,
    body.dark-mode .about-intro,
    body.dark-mode .hero-section,
    body.dark-mode .site-header,
    body.dark-mode .tip-item {
        background-color: #1e293b;
        color: #cbd5e1;
    }
    
    body.dark-mode .content-card p,
    body.dark-mode .info-list li,
    body.dark-mode .about-text p,
    body.dark-mode .gallery-info p,
    body.dark-mode .info-item p,
    body.dark-mode .tip-content p {
        color: #cbd5e1;
    }
    
    body.dark-mode .form-group input,
    body.dark-mode .form-group select,
    body.dark-mode .form-group textarea {
        background-color: #334155;
        border-color: #475569;
        color: #e2e8f0;
    }
    
    body.dark-mode .filter-btn {
        background-color: #1e293b;
        color: #cbd5e1;
        border-color: #475569;
    }
    
    body.dark-mode .filter-btn:hover,
    body.dark-mode .filter-btn.active {
        background-color: var(--secondary-color);
        color: white;
    }
    
    body.dark-mode .site-footer {
        background-color: #0a0f1c;
    }
    
    /* Form validation styles */
    .form-group input.error,
    .form-group select.error,
    .form-group textarea.error {
        border-color: var(--error-color) !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }
    
    .form-group input.success,
    .form-group select.success,
    .form-group textarea.success {
        border-color: var(--success-color) !important;
    }
    
    .checkbox-group.error label {
        color: var(--error-color) !important;
    }
    
    body.dark-mode .form-group input.error,
    body.dark-mode .form-group select.error,
    body.dark-mode .form-group textarea.error {
        border-color: var(--error-color) !important;
    }
    
    /* Keyboard navigation styles */
    .keyboard-navigation *:focus {
        outline: 2px solid var(--accent-color) !important;
        outline-offset: 2px !important;
    }
`;
document.head.appendChild(styleSheet);

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Escape key closes any open modals or tooltips
    if (e.key === 'Escape') {
        const tooltips = document.querySelectorAll('.tooltip');
        tooltips.forEach(tooltip => tooltip.remove());
    }
    
    // Tab navigation enhancement
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Initialize on page load
window.addEventListener('load', function() {
    // Remove loading class from body
    document.body.classList.remove('loading');
    
    // Show success message if there's a success parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true') {
        const notification = document.getElementById('form-notification');
        if (notification) {
            showNotification('Form berhasil dikirim! Terima kasih atas pendaftaran Anda.', 'success');
        }
    }
});

// Helper function to show notifications (for global use)
window.showNotification = function(message, type) {
    const notification = document.getElementById('form-notification') || 
                       document.querySelector('.form-notification');
    
    if (!notification) {
        // Create notification element if it doesn't exist
        const newNotification = document.createElement('div');
        newNotification.id = 'global-notification';
        newNotification.className = 'form-notification';
        document.body.appendChild(newNotification);
        
        newNotification.textContent = message;
        newNotification.className = 'form-notification ' + type;
        newNotification.style.display = 'block';
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            newNotification.style.display = 'none';
        }, 5000);
        
        return;
    }
    
    notification.textContent = message;
    notification.className = 'form-notification ' + type;
    notification.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        notification.style.display = 'none';
    }, 5000);
};

// Export functions for module usage if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initCommonFeatures,
        initMobileFeatures,
        initRealTimeClock,
        initSmoothScrolling,
        initAnimations,
        initFormValidation,
        initGalleryFilter,
        initImageLazyLoading,
        initDarkModeToggle,
        initPageSpecificFeatures,
        initHamburgerMenu
    };
}
// Dalam fungsi initMobileFeatures() atau initCommonFeatures()
function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('.nav-list');
    const body = document.body;
    
    if (hamburger && navList) {
        hamburger.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            hamburger.classList.toggle('active');
            navList.classList.toggle('active');
            body.classList.toggle('menu-open');
        });
        
        // Close menu when clicking on a nav link
        const navLinks = navList.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navList.classList.remove('active');
                body.classList.remove('menu-open');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (navList.classList.contains('active') && 
                !navList.contains(e.target) && 
                !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navList.classList.remove('active');
                body.classList.remove('menu-open');
            }
        });
    }
}
// Test function untuk hamburger
function testHamburgerMenu() {
    console.log('Testing hamburger menu...');
    console.log('Hamburger element:', document.querySelector('.hamburger'));
    console.log('Nav list element:', document.querySelector('.nav-list'));
    
    // Simulate mobile view
    const isMobile = window.innerWidth <= 768;
    console.log('Is mobile view:', isMobile);
    console.log('Hamburger visible:', document.querySelector('.hamburger')?.style.display !== 'none');
}
window.addEventListener('load', testHamburgerMenu);