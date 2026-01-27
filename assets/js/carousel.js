// Carousel functionality for Villapoint International Group website

class Carousel {
    constructor(container, options = {}) {
        this.container = container;
        this.slides = container.querySelectorAll('.slide, .testimonial-card, .design-card');
        this.indicators = container.querySelectorAll('.indicator');
        this.prevBtn = container.querySelector('.carousel-prev');
        this.nextBtn = container.querySelector('.carousel-next');
        
        this.options = {
            autoPlay: options.autoPlay || false,
            interval: options.interval || 5000,
            loop: options.loop || true,
            ...options
        };
        
        this.currentIndex = 0;
        this.isAnimating = false;
        this.autoPlayInterval = null;
        
        this.init();
    }
    
    init() {
        // Set initial active slide
        this.showSlide(this.currentIndex);
        
        // Event listeners for controls
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.next());
        }
        
        // Event listeners for indicators
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });
        
        // Touch/swipe support for mobile
        this.addTouchSupport();
        
        // Auto-play if enabled
        if (this.options.autoPlay) {
            this.startAutoPlay();
            
            // Pause auto-play on hover
            this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
            this.container.addEventListener('mouseleave', () => this.startAutoPlay());
        }
    }
    
    showSlide(index) {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        
        // Hide all slides
        this.slides.forEach(slide => {
            slide.classList.remove('active');
            slide.style.opacity = '0';
        });
        
        // Update indicators
        this.indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Calculate the actual index (for looping)
        let actualIndex = index;
        if (this.options.loop) {
            if (index < 0) actualIndex = this.slides.length - 1;
            if (index >= this.slides.length) actualIndex = 0;
        } else {
            actualIndex = Math.max(0, Math.min(index, this.slides.length - 1));
        }
        
        this.currentIndex = actualIndex;
        
        // Show current slide
        this.slides[this.currentIndex].classList.add('active');
        this.slides[this.currentIndex].style.opacity = '1';
        
        // Update active indicator
        if (this.indicators[this.currentIndex]) {
            this.indicators[this.currentIndex].classList.add('active');
        }
        
        // Reset animation flag after transition
        setTimeout(() => {
            this.isAnimating = false;
        }, 600);
    }
    
    next() {
        this.showSlide(this.currentIndex + 1);
    }
    
    prev() {
        this.showSlide(this.currentIndex - 1);
    }
    
    goToSlide(index) {
        this.showSlide(index);
    }
    
    addTouchSupport() {
        let startX = 0;
        let endX = 0;
        
        this.container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        this.container.addEventListener('touchmove', (e) => {
            endX = e.touches[0].clientX;
        });
        
        this.container.addEventListener('touchend', () => {
            const diff = startX - endX;
            const minSwipeDistance = 50;
            
            if (Math.abs(diff) > minSwipeDistance) {
                if (diff > 0) {
                    this.next();
                } else {
                    this.prev();
                }
            }
        });
    }
    
    startAutoPlay() {
        if (this.options.autoPlay && !this.autoPlayInterval) {
            this.autoPlayInterval = setInterval(() => {
                this.next();
            }, this.options.interval);
        }
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// Initialize carousels when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Hero carousel
    const heroCarousel = document.getElementById('hero-carousel');
    if (heroCarousel) {
        new Carousel(heroCarousel, {
            autoPlay: true,
            interval: 6000
        });
    }
    
    // Designs carousel
    const designsCarousel = document.getElementById('designs-carousel');
    if (designsCarousel) {
        initDesignsCarousel(designsCarousel);
    }
    
    // Testimonials carousel
    const testimonialsCarousel = document.getElementById('testimonials-carousel');
    if (testimonialsCarousel) {
        new Carousel(testimonialsCarousel, {
            autoPlay: true,
            interval: 8000
        });
    }
});

// Designs carousel with filtering
function initDesignsCarousel(container) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const carouselContainer = container.querySelector('.carousel-container');
    
    // Sample designs data (in production, this would come from an API or JSON file)
    const designs = [
        {
            id: 'VP-DES-001',
            title: 'Modern 5BR Family Home',
            category: '5br',
            price: 'KES 8.5M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 5,
            bathrooms: 4,
            floors: 2,
            area: '4500 sqft'
        },
        {
            id: 'VP-DES-002',
            title: 'Luxury 4BR Villa',
            category: '4br',
            price: 'KES 6.2M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 4,
            bathrooms: 3,
            floors: 2,
            area: '3800 sqft'
        },
        {
            id: 'VP-DES-003',
            title: 'Contemporary 3BR House',
            category: '3br',
            price: 'KES 4.8M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 3,
            bathrooms: 2,
            floors: 1,
            area: '2800 sqft'
        },
        {
            id: 'VP-DES-004',
            title: 'Commercial Office Building',
            category: 'commercial',
            price: 'KES 15M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 0,
            bathrooms: 6,
            floors: 3,
            area: '12000 sqft'
        },
        {
            id: 'VP-DES-005',
            title: 'Modern Apartment Block',
            category: 'apartments',
            price: 'KES 22M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 12,
            bathrooms: 12,
            floors: 4,
            area: '18000 sqft'
        },
        {
            id: 'VP-DES-006',
            title: 'Executive 5BR Mansion',
            category: '5br',
            price: 'KES 12.5M',
            image: 'assets/images/placeholder.jpg',
            bedrooms: 5,
            bathrooms: 5,
            floors: 3,
            area: '6200 sqft'
        }
    ];
    
    // Render designs
    function renderDesigns(filter = 'all') {
        const filteredDesigns = filter === 'all' 
            ? designs 
            : designs.filter(design => design.category === filter);
        
        carouselContainer.innerHTML = '';
        
        filteredDesigns.forEach(design => {
            const designCard = createDesignCard(design);
            carouselContainer.appendChild(designCard);
        });
        
        // Reinitialize carousel for the filtered items
        if (filteredDesigns.length > 0) {
            new Carousel(container, {
                autoPlay: false
            });
        }
    }
    
    // Create design card HTML
    function createDesignCard(design) {
        const card = document.createElement('div');
        card.className = 'design-card';
        card.innerHTML = `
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
        return card;
    }
    
    // Filter button event listeners
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active filter button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter designs
            const filter = this.dataset.filter;
            renderDesigns(filter);
        });
    });
    
    // Initial render
    renderDesigns('all');
}

// Export Carousel class for use in other modules
window.Carousel = Carousel;

// Enhanced testimonials carousel
class TestimonialsCarousel extends Carousel {
    constructor(container, options = {}) {
        super(container, {
            autoPlay: true,
            interval: 8000,
            loop: true,
            ...options
        });
        
        this.initTestimonials();
    }
    
    initTestimonials() {
        // Add specific testimonials functionality
        this.setupAutoPlay();
        this.addProgressBar();
    }
    
    setupAutoPlay() {
        if (this.options.autoPlay) {
            this.startAutoPlay();
            
            // Pause on hover
            this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
            this.container.addEventListener('mouseleave', () => this.startAutoPlay());
            
            // Pause when tab is not visible
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    this.stopAutoPlay();
                } else {
                    this.startAutoPlay();
                }
            });
        }
    }
    
    addProgressBar() {
        if (!this.options.autoPlay) return;
        
        const progressBar = document.createElement('div');
        progressBar.className = 'carousel-progress';
        progressBar.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 0;
            height: 3px;
            background: var(--accent-color);
            width: 0%;
            transition: width ${this.options.interval}ms linear;
        `;
        
        this.container.appendChild(progressBar);
        this.progressBar = progressBar;
        
        this.updateProgressBar();
    }
    
    updateProgressBar() {
        if (!this.progressBar) return;
        
        this.progressBar.style.width = '0%';
        
        setTimeout(() => {
            if (this.progressBar) {
                this.progressBar.style.width = '100%';
            }
        }, 50);
    }
    
    showSlide(index) {
        super.showSlide(index);
        this.updateProgressBar();
    }
}

// Initialize testimonials carousel
document.addEventListener('DOMContentLoaded', function() {
    const testimonialsCarousel = document.getElementById('testimonials-carousel');
    if (testimonialsCarousel) {
        new TestimonialsCarousel(testimonialsCarousel, {
            autoPlay: true,
            interval: 8000
        });
    }
});
