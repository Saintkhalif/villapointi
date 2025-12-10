// Main JavaScript file for Villapoint International Group website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initLoadingScreen();
    initTopInfoBar();
    initNavigation();
    initScrollToTop();
    initSearchModal();
    initFloatingWhatsApp();
    initStickyHeader();
    initLazyLoading();
});

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    
    // Simulate loading time (remove in production)
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1000);
}

// Top Info Bar - Hide on Scroll
function initTopInfoBar() {
    const topInfoBar = document.getElementById('top-info-bar');
    const mobileToggle = document.querySelector('.mobile-info-toggle');
    let lastScrollTop = 0;
    
    if (topInfoBar && mobileToggle) {
        // Mobile toggle functionality
        mobileToggle.addEventListener('click', function() {
            topInfoBar.classList.toggle('expanded');
        });
        
        // Hide on scroll functionality
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling down
                topInfoBar.classList.add('hidden');
            } else {
                // Scrolling up
                topInfoBar.classList.remove('hidden');
            }
            
            lastScrollTop = scrollTop;
        });
    }
}

// Navigation
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navMenu.contains(event.target) && !hamburger.contains(event.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// Sticky Header
function initStickyHeader() {
    const header = document.getElementById('header');
    let lastScrollTop = 0;
    
    if (header) {
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 100) {
                header.classList.add('sticky');
            } else {
                header.classList.remove('sticky');
            }
            
            lastScrollTop = scrollTop;
        });
    }
}

// Scroll to Top
function initScrollToTop() {
    const scrollButton = document.getElementById('scroll-to-top');
    
    if (scrollButton) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollButton.classList.add('visible');
            } else {
                scrollButton.classList.remove('visible');
            }
        });
        
        // Scroll to top when clicked
        scrollButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Search Modal
function initSearchModal() {
    const searchBtn = document.getElementById('search-btn');
    const closeSearch = document.getElementById('close-search');
    const searchModal = document.getElementById('search-modal');
    
    if (searchBtn && closeSearch && searchModal) {
        // Open search modal
        searchBtn.addEventListener('click', function() {
            searchModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        // Close search modal
        closeSearch.addEventListener('click', function() {
            searchModal.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        // Close modal when clicking outside
        searchModal.addEventListener('click', function(event) {
            if (event.target === searchModal) {
                searchModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && searchModal.classList.contains('active')) {
                searchModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// Floating WhatsApp
function initFloatingWhatsApp() {
    // WhatsApp functionality is handled via HTML links
    // This function can be extended for tracking or additional functionality
    console.log('WhatsApp functionality initialized');
}

// Lazy Loading
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

// Utility Functions
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Form Validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.classList.add('error');
                isValid = false;
            }
        }
        
        // Phone validation
        if (input.type === 'tel' && input.value) {
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            if (!phoneRegex.test(input.value)) {
                input.classList.add('error');
                isValid = false;
            }
        }
    });
    
    return isValid;
}

// Generate WhatsApp Message
function generateWhatsAppMessage(service = '', projectId = '') {
    const baseMessage = "Hi Villapoint — I'm interested in";
    let message = baseMessage;
    
    if (service) {
        message += ` ${service}`;
    } else {
        message += " your services";
    }
    
    if (projectId) {
        message += ` (Project: ${projectId})`;
    }
    
    message += ". My name: [Name], Contact: [Phone]";
    
    return encodeURIComponent(message);
}

// Export functions for use in other modules
window.VillapointUtils = {
    debounce,
    throttle,
    validateForm,
    generateWhatsAppMessage
};


// Add these functions to the existing main.js file

// Initialize modals for design detail page
function initDesignDetailModals() {
    const quoteBtn = document.getElementById('get-quote-btn');
    const quoteModal = document.getElementById('quote-modal');
    const quoteClose = document.getElementById('quote-close');
    const quoteForm = document.getElementById('quote-form');
    
    if (quoteBtn && quoteModal) {
        quoteBtn.addEventListener('click', function() {
            quoteModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        quoteClose.addEventListener('click', function() {
            quoteModal.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        // Close modal when clicking outside
        quoteModal.addEventListener('click', function(event) {
            if (event.target === quoteModal) {
                quoteModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && quoteModal.classList.contains('active')) {
                quoteModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Quote form submission
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    quoteModal.classList.remove('active');
                    document.body.style.overflow = '';
                    
                    // Show success message
                    showSuccessMessage('Thank you for your quote request! We will contact you within 24 hours.');
                    
                    quoteForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
    }
    
    // Download plan button
    const downloadBtn = document.getElementById('download-plan-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            // Simulate download
            showSuccessMessage('Plan download started! Check your downloads folder.');
            
            // Track download
            VillapointAnalytics.trackEvent('plan_download', {
                project_id: 'VP-DES-001',
                project_title: 'Modern 5BR Family Home'
            });
        });
    }
}

// Initialize FAQ functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// Initialize similar designs carousel
function initSimilarDesigns() {
    const container = document.getElementById('similar-designs-carousel');
    if (!container) return;
    
    // Sample similar designs data
    const similarDesigns = [
        {
            id: 'VP-DES-002',
            title: 'Luxury 4BR Villa',
            price: 'KES 6.2M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 4,
            bathrooms: 3,
            floors: 2,
            area: '3800 sqft'
        },
        {
            id: 'VP-DES-006',
            title: 'Executive 5BR Mansion',
            price: 'KES 12.5M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 5,
            bathrooms: 5,
            floors: 3,
            area: '6200 sqft'
        },
        {
            id: 'VP-DES-011',
            title: 'Grand 5BR Estate',
            price: 'KES 15.8M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 5,
            bathrooms: 4,
            floors: 2,
            area: '5800 sqft'
        }
    ];
    
    // Render similar designs
    similarDesigns.forEach(design => {
        const designCard = createSimilarDesignCard(design);
        container.appendChild(designCard);
    });
    
    // Initialize carousel
    if (similarDesigns.length > 0) {
        new Carousel(document.querySelector('.similar-designs .designs-carousel'), {
            autoPlay: false
        });
    }
}

function createSimilarDesignCard(design) {
    const div = document.createElement('div');
    div.className = 'design-card';
    div.innerHTML = `
        <div class="design-image">
            <img src="${design.image}" alt="${design.title}" loading="lazy">
            <div class="design-overlay">
                <h3 class="design-title">${design.title}</h3>
            </div>
        </div>
        <div class="design-content">
            <div class="design-meta">
                <span class="design-price">${design.price}</span>
                <span class="design-id">${design.id}</span>
            </div>
            <div class="design-features">
                <div class="feature">
                    <i class="fas fa-bed"></i>
                    <span>${design.bedrooms} BR</span>
                </div>
                <div class="feature">
                    <i class="fas fa-bath"></i>
                    <span>${design.bathrooms} Bath</span>
                </div>
                <div class="feature">
                    <i class="fas fa-layer-group"></i>
                    <span>${design.floors} Floors</span>
                </div>
                <div class="feature">
                    <i class="fas fa-ruler-combined"></i>
                    <span>${design.area}</span>
                </div>
            </div>
            <div class="design-actions">
                <a href="design-detail.html?id=${design.id}" class="btn btn-primary">View Details</a>
                <a href="https://wa.me/254706720933?text=${encodeURIComponent(`Hi Villapoint — I'm interested in ${design.title} (${design.id}). My name: [Name], Contact: [Phone]`)}" 
                   class="btn btn-outline" target="_blank">
                    <i class="fab fa-whatsapp"></i>
                </a>
            </div>
        </div>
    `;
    return div;
}

// Initialize property search
function initPropertySearch() {
    const searchForm = document.querySelector('.advanced-search');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const searchParams = {
                type: formData.get('property-type'),
                location: formData.get('location'),
                price: formData.get('price-range'),
                bedrooms: formData.get('bedrooms'),
                bathrooms: formData.get('bathrooms')
            };
            
            // Simulate search
            simulatePropertySearch(searchParams);
            
            // Track search
            VillapointAnalytics.trackEvent('property_search', searchParams);
        });
    }
}

function simulatePropertySearch(params) {
    // Show loading state
    const grid = document.getElementById('properties-grid');
    const originalContent = grid.innerHTML;
    
    grid.innerHTML = `
        <div class="loading-state" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
            <div class="loading-spinner" style="width: 40px; height: 40px; border: 3px solid #f3f3f3; border-top: 3px solid var(--accent-color); border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1rem;"></div>
            <p>Searching properties...</p>
        </div>
    `;
    
    // Simulate API call delay
    setTimeout(() => {
        // In a real application, this would be an API call
        const filteredProperties = getFilteredProperties(params);
        renderProperties(filteredProperties);
    }, 1500);
}

function getFilteredProperties(params) {
    // Sample property data
    const allProperties = [
        {
            id: 'VP-PROP-001',
            title: 'Luxury 5BR Villa',
            type: 'Villa',
            location: 'Karen, Nairobi',
            price: 28500000,
            priceDisplay: 'KES 28.5M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 5,
            bathrooms: 4,
            area: '4500 sqft',
            status: 'for-sale'
        },
        {
            id: 'VP-PROP-002',
            title: 'Modern Apartment',
            type: 'Apartment',
            location: 'Westlands, Nairobi',
            price: 18500000,
            priceDisplay: 'KES 18.5M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 3,
            bathrooms: 2,
            area: '1800 sqft',
            status: 'for-sale'
        },
        {
            id: 'VP-PROP-003',
            title: 'Commercial Office Space',
            type: 'Commercial',
            location: 'CBD, Nairobi',
            price: 45000000,
            priceDisplay: 'KES 45M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 0,
            bathrooms: 6,
            area: '8000 sqft',
            status: 'for-lease'
        }
    ];
    
    // Filter properties based on search parameters
    return allProperties.filter(property => {
        if (params.type && property.type.toLowerCase() !== params.type.toLowerCase()) return false;
        if (params.location && !property.location.toLowerCase().includes(params.location.toLowerCase())) return false;
        if (params.bedrooms && property.bedrooms < parseInt(params.bedrooms)) return false;
        if (params.bathrooms && property.bathrooms < parseInt(params.bathrooms)) return false;
        return true;
    });
}

function renderProperties(properties) {
    const grid = document.getElementById('properties-grid');
    
    if (properties.length === 0) {
        grid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                <h3>No Properties Found</h3>
                <p>Try adjusting your search criteria</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = '';
    
    properties.forEach(property => {
        const propertyCard = createPropertyCard(property);
        grid.appendChild(propertyCard);
    });
}

function createPropertyCard(property) {
    const div = document.createElement('div');
    div.className = 'property-card stagger-item';
    div.innerHTML = `
        <div class="property-image">
            <img src="${property.image}" alt="${property.title}" loading="lazy">
            <div class="property-badge">${property.type}</div>
            <div class="property-overlay">
                <h3 class="property-title">${property.title}</h3>
            </div>
        </div>
        <div class="property-content">
            <h3 class="property-title">${property.title}</h3>
            <p class="property-location">
                <i class="fas fa-map-marker-alt"></i>
                ${property.location}
            </p>
            <div class="property-features">
                <div class="feature">
                    <i class="fas fa-bed"></i>
                    <span>${property.bedrooms} BR</span>
                </div>
                <div class="feature">
                    <i class="fas fa-bath"></i>
                    <span>${property.bathrooms} Bath</span>
                </div>
                <div class="feature">
                    <i class="fas fa-ruler-combined"></i>
                    <span>${property.area}</span>
                </div>
            </div>
            <div class="property-meta">
                <span class="property-price">${property.priceDisplay}</span>
                <span class="property-status ${property.status}">${property.status === 'for-sale' ? 'For Sale' : 'For Lease'}</span>
            </div>
            <div class="property-actions">
                <a href="property-detail.html?id=${property.id}" class="btn btn-primary">View Details</a>
                <a href="https://wa.me/254706720933?text=${encodeURIComponent(`Hi Villapoint — I'm interested in ${property.title} (${property.id}). My name: [Name], Contact: [Phone]`)}" 
                   class="btn btn-outline" target="_blank">
                    <i class="fab fa-whatsapp"></i>
                </a>
            </div>
        </div>
    `;
    return div;
}

// Initialize project management consultation modal
function initConsultationModal() {
    const consultationBtn = document.querySelector('.cta-buttons .btn-primary');
    const consultationModal = document.getElementById('consultation-modal');
    const consultationClose = document.getElementById('consultation-close');
    const consultationForm = document.getElementById('consultation-form');
    
    if (consultationBtn && consultationModal) {
        consultationBtn.addEventListener('click', function(e) {
            e.preventDefault();
            consultationModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        consultationClose.addEventListener('click', function() {
            consultationModal.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        consultationModal.addEventListener('click', function(event) {
            if (event.target === consultationModal) {
                consultationModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && consultationModal.classList.contains('active')) {
                consultationModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    if (consultationForm) {
        consultationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    consultationModal.classList.remove('active');
                    document.body.style.overflow = '';
                    
                    showSuccessMessage('Thank you for your consultation request! We will contact you within 24 hours.');
                    
                    consultationForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
    }
}

// Success message function
function showSuccessMessage(message) {
    // Create success modal if it doesn't exist
    if (!document.getElementById('success-modal')) {
        const successModalHTML = `
            <div class="success-modal" id="success-modal">
                <div class="success-modal-content">
                    <div class="success-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <h3 class="success-title">Success!</h3>
                    <p class="success-message">${message}</p>
                    <button class="btn btn-primary" id="success-close">Close</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', successModalHTML);
        
        // Add event listener for close button
        document.getElementById('success-close').addEventListener('click', function() {
            document.getElementById('success-modal').classList.remove('active');
        });
    } else {
        // Update existing modal
        document.querySelector('.success-message').textContent = message;
    }
    
    // Show modal
    document.getElementById('success-modal').classList.add('active');
}

// Update the main DOMContentLoaded function
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components from original main.js
    initLoadingScreen();
    initTopInfoBar();
    initNavigation();
    initScrollToTop();
    initSearchModal();
    initFloatingWhatsApp();
    initStickyHeader();
    initLazyLoading();
    
    // Initialize new components based on page
    if (document.querySelector('.design-detail')) {
        initDesignDetailModals();
        initSimilarDesigns();
    }
    
    if (document.getElementById('properties-grid')) {
        initPropertySearch();
        // Load initial properties
        renderProperties(getFilteredProperties({}));
    }
    
    if (document.querySelector('.project-management')) {
        initConsultationModal();
    }
    
    if (document.querySelector('.faq-section')) {
        initFAQ();
    }
    
    // Initialize contact form success modal
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    showSuccessMessage('Thank you for your message! We will get back to you within 24 hours.');
                    
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
    }
});

// Add these utility functions to VillapointUtils
window.VillapointUtils = {
    ...window.VillapointUtils, // Keep existing utilities
    validateForm,
    showSuccessMessage,
    initDesignDetailModals,
    initFAQ,
    initPropertySearch,
    initConsultationModal
};

// Enhanced Why Choose Us Interactions
function initEnhancedWhyChooseUs() {
    const advantageCards = document.querySelectorAll('.advantage-card.enhanced');
    const supportingStats = document.querySelectorAll('.stat-item');
    const progressRings = document.querySelectorAll('.progress-ring');
    
    // Add animation classes
    advantageCards.forEach(card => {
        card.classList.add('animate-on-scroll');
    });
    
    supportingStats.forEach(stat => {
        stat.classList.add('animate-on-scroll');
    });
    
    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Animate progress rings
                if (entry.target.classList.contains('progress-ring')) {
                    const value = entry.target.dataset.value;
                    const fill = entry.target.querySelector('.progress-fill');
                    const offset = 251.2 - (251.2 * value) / 100;
                    fill.style.strokeDashoffset = offset;
                }
                
                // Animate counter circles
                if (entry.target.classList.contains('stat-circle')) {
                    const value = parseInt(entry.target.dataset.value);
                    const numberElement = entry.target.querySelector('.stat-number');
                    animateCounter(numberElement, value, 2000);
                }
            }
        });
    }, { threshold: 0.2 });
    
    // Observe all animatable elements
    document.querySelectorAll('.animate-on-scroll, .progress-ring, .stat-circle').forEach(el => {
        observer.observe(el);
    });
    
    // Card flip animation
    advantageCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
    
    // Animate level bars on hover
    const levelFills = document.querySelectorAll('.level-fill, .meter-fill');
    levelFills.forEach(fill => {
        const parent = fill.parentElement;
        parent.addEventListener('mouseenter', () => {
            fill.style.transform = 'scaleX(1.05)';
        });
        
        parent.addEventListener('mouseleave', () => {
            fill.style.transform = 'scaleX(1)';
        });
    });
}

// Counter animation
function animateCounter(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16); // 60fps
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (element.textContent.includes('%') ? '%' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (element.textContent.includes('%') ? '%' : '');
        }
    }, 16);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initEnhancedWhyChooseUs();
});

// Testimonials Carousel
class TestimonialsCarousel {
    constructor() {
        this.carousel = document.getElementById('testimonials-carousel');
        this.cards = this.carousel.querySelectorAll('.testimonial-card');
        this.prevBtn = document.getElementById('testimonial-prev');
        this.nextBtn = document.getElementById('testimonial-next');
        this.indicators = document.querySelectorAll('.indicator');
        
        this.currentIndex = 0;
        this.totalCards = this.cards.length;
        this.autoPlayInterval = null;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateCarousel();
        this.startAutoPlay();
        
        // Intersection Observer for animations
        this.setupIntersectionObserver();
    }
    
    setupEventListeners() {
        // Previous button
        this.prevBtn.addEventListener('click', () => {
            this.prev();
            this.resetAutoPlay();
        });
        
        // Next button
        this.nextBtn.addEventListener('click', () => {
            this.next();
            this.resetAutoPlay();
        });
        
        // Indicators
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.goToSlide(index);
                this.resetAutoPlay();
            });
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });
        
        // Touch/swipe support
        this.setupTouchSupport();
        
        // Pause autoplay on hover
        this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    setupTouchSupport() {
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        this.carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
    }
    
    handleSwipe(startX, endX) {
        const minSwipeDistance = 50;
        const distance = startX - endX;
        
        if (Math.abs(distance) > minSwipeDistance) {
            if (distance > 0) {
                this.next();
            } else {
                this.prev();
            }
            this.resetAutoPlay();
        }
    }
    
    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.totalCards) % this.totalCards;
        this.updateCarousel();
    }
    
    next() {
        this.currentIndex = (this.currentIndex + 1) % this.totalCards;
        this.updateCarousel();
    }
    
    goToSlide(index) {
        this.currentIndex = index;
        this.updateCarousel();
    }
    
    updateCarousel() {
        // Update cards
        this.cards.forEach((card, index) => {
            card.classList.remove('active');
            if (index === this.currentIndex) {
                card.classList.add('active');
                
                // Add animation class for entrance
                card.style.animation = 'fadeInUp 0.6s ease forwards';
                setTimeout(() => {
                    card.style.animation = '';
                }, 600);
            }
        });
        
        // Update indicators
        this.indicators.forEach((indicator, index) => {
            indicator.classList.remove('active');
            if (index === this.currentIndex) {
                indicator.classList.add('active');
            }
        });
        
        // Scroll to active card
        const activeCard = this.cards[this.currentIndex];
        activeCard.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        });
    }
    
    startAutoPlay() {
        if (!this.autoPlayInterval) {
            this.autoPlayInterval = setInterval(() => {
                this.next();
            }, 5000); // Change every 5 seconds
        }
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
    
    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
    
    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animate stats when testimonials section is visible
                    this.animateStats();
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(this.carousel);
    }
    
    animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
            const target = parseInt(stat.dataset.count);
            const counter = new Counter(stat, {
                duration: 2000,
                delay: 500,
                formatter: value => value.toLocaleString()
            });
        });
    }
}

// Initialize testimonials carousel
document.addEventListener('DOMContentLoaded', function() {
    new TestimonialsCarousel();
    
    // Initialize Counter class if not already defined
    if (typeof Counter === 'undefined') {
        class Counter {
            constructor(element, options = {}) {
                this.element = element;
                this.target = parseInt(element.dataset.count || element.textContent);
                this.duration = options.duration || 2000;
                this.delay = options.delay || 0;
                this.formatter = options.formatter || (value => value);
                
                this.animate();
            }
            
            animate() {
                setTimeout(() => {
                    let start = 0;
                    const increment = this.target / (this.duration / 16); // 60fps
                    const timer = setInterval(() => {
                        start += increment;
                        if (start >= this.target) {
                            this.element.textContent = this.formatter(this.target);
                            clearInterval(timer);
                        } else {
                            this.element.textContent = this.formatter(Math.floor(start));
                        }
                    }, 16);
                }, this.delay);
            }
        }
        
        window.Counter = Counter;
    }
});
