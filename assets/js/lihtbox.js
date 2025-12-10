// Lightbox functionality for image galleries

class Lightbox {
    constructor(options = {}) {
        this.options = {
            selector: options.selector || '.gallery-zoom',
            imageSelector: options.imageSelector || '.gallery-thumbnails img',
            ...options
        };
        
        this.currentIndex = 0;
        this.images = [];
        this.isOpen = false;
        
        this.init();
    }
    
    init() {
        this.createLightbox();
        this.setupEventListeners();
    }
    
    createLightbox() {
        // Create lightbox HTML if it doesn't exist
        if (!document.getElementById('lightbox')) {
            const lightboxHTML = `
                <div class="lightbox" id="lightbox">
                    <div class="lightbox-content">
                        <button class="lightbox-close" id="lightbox-close">
                            <i class="fas fa-times"></i>
                        </button>
                        <button class="lightbox-prev" id="lightbox-prev">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="lightbox-next" id="lightbox-next">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                        <img src="" alt="" id="lightbox-image">
                        <div class="lightbox-caption" id="lightbox-caption"></div>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', lightboxHTML);
            
            // Add lightbox styles
            this.addLightboxStyles();
        }
        
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImage = document.getElementById('lightbox-image');
        this.lightboxCaption = document.getElementById('lightbox-caption');
    }
    
    addLightboxStyles() {
        const styles = `
            .lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(22, 20, 45, 0.95);
                display: none;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .lightbox.active {
                display: flex;
                opacity: 1;
            }
            
            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .lightbox-content img {
                max-width: 100%;
                max-height: 90vh;
                object-fit: contain;
                border-radius: 8px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            }
            
            .lightbox-close {
                position: absolute;
                top: -50px;
                right: 0;
                background: none;
                border: none;
                color: white;
                font-size: 2rem;
                cursor: pointer;
                transition: color 0.3s ease;
            }
            
            .lightbox-close:hover {
                color: var(--accent-color);
            }
            
            .lightbox-prev,
            .lightbox-next {
                position: absolute;
                top: 50%;
                transform: translateY(-50%);
                background: rgba(255, 255, 255, 0.2);
                border: none;
                color: white;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: background 0.3s ease;
                backdrop-filter: blur(10px);
            }
            
            .lightbox-prev {
                left: 20px;
            }
            
            .lightbox-next {
                right: 20px;
            }
            
            .lightbox-prev:hover,
            .lightbox-next:hover {
                background: var(--accent-color);
            }
            
            .lightbox-caption {
                position: absolute;
                bottom: -50px;
                left: 0;
                right: 0;
                text-align: center;
                color: white;
                font-size: 1rem;
            }
            
            @media (max-width: 768px) {
                .lightbox-prev,
                .lightbox-next {
                    width: 40px;
                    height: 40px;
                }
                
                .lightbox-prev {
                    left: 10px;
                }
                
                .lightbox-next {
                    right: 10px;
                }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
    
    setupEventListeners() {
        // Zoom buttons
        const zoomButtons = document.querySelectorAll(this.options.selector);
        zoomButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.openFromButton(button);
            });
        });
        
        // Thumbnail images
        const thumbnails = document.querySelectorAll(this.options.imageSelector);
        thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', (e) => {
                e.preventDefault();
                this.openFromThumbnail(thumb, index);
            });
        });
        
        // Lightbox controls
        document.getElementById('lightbox-close').addEventListener('click', () => this.close());
        document.getElementById('lightbox-prev').addEventListener('click', () => this.prev());
        document.getElementById('lightbox-next').addEventListener('click', () => this.next());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.isOpen) return;
            
            switch (e.key) {
                case 'Escape':
                    this.close();
                    break;
                case 'ArrowLeft':
                    this.prev();
                    break;
                case 'ArrowRight':
                    this.next();
                    break;
            }
        });
        
        // Close on background click
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.close();
            }
        });
    }
    
    openFromButton(button) {
        const mainImage = document.getElementById('main-image');
        if (mainImage) {
            this.images = [mainImage.src];
            this.currentIndex = 0;
            this.showImage(mainImage.src, mainImage.alt);
        }
    }
    
    openFromThumbnail(thumbnail, index) {
        const thumbnails = document.querySelectorAll(this.options.imageSelector);
        this.images = Array.from(thumbnails).map(thumb => thumb.src);
        this.currentIndex = index;
        this.showImage(thumbnail.src, thumbnail.alt);
    }
    
    showImage(src, alt) {
        this.lightboxImage.src = src;
        this.lightboxImage.alt = alt;
        this.lightboxCaption.textContent = alt;
        this.lightbox.classList.add('active');
        this.isOpen = true;
        document.body.style.overflow = 'hidden';
    }
    
    close() {
        this.lightbox.classList.remove('active');
        this.isOpen = false;
        document.body.style.overflow = '';
        
        // Reset after transition
        setTimeout(() => {
            this.lightboxImage.src = '';
            this.lightboxCaption.textContent = '';
        }, 300);
    }
    
    prev() {
        if (this.images.length <= 1) return;
        
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateImage();
    }
    
    next() {
        if (this.images.length <= 1) return;
        
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateImage();
    }
    
    updateImage() {
        const newSrc = this.images[this.currentIndex];
        const thumbnails = document.querySelectorAll(this.options.imageSelector);
        const newAlt = thumbnails[this.currentIndex]?.alt || '';
        
        // Add loading state
        this.lightboxImage.style.opacity = '0';
        
        setTimeout(() => {
            this.lightboxImage.src = newSrc;
            this.lightboxImage.alt = newAlt;
            this.lightboxCaption.textContent = newAlt;
            this.lightboxImage.style.opacity = '1';
        }, 200);
    }
}

// Gallery functionality for project detail pages
class ImageGallery {
    constructor(container) {
        this.container = container;
        this.mainImage = container.querySelector('.main-image img');
        this.thumbnails = container.querySelectorAll('.thumbnail');
        this.currentIndex = 0;
        
        this.init();
    }
    
    init() {
        this.setupThumbnailClick();
        this.setupKeyboardNavigation();
    }
    
    setupThumbnailClick() {
        this.thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', () => {
                this.selectThumbnail(index);
            });
        });
    }
    
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (!this.container.contains(document.activeElement)) return;
            
            switch (e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.selectThumbnail((this.currentIndex - 1 + this.thumbnails.length) % this.thumbnails.length);
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.selectThumbnail((this.currentIndex + 1) % this.thumbnails.length);
                    break;
            }
        });
    }
    
    selectThumbnail(index) {
        // Update active thumbnail
        this.thumbnails.forEach(thumb => thumb.classList.remove('active'));
        this.thumbnails[index].classList.add('active');
        
        // Update main image
        const newImage = this.thumbnails[index].dataset.image;
        if (newImage && this.mainImage) {
            this.mainImage.style.opacity = '0';
            
            setTimeout(() => {
                this.mainImage.src = newImage;
                this.mainImage.style.opacity = '1';
            }, 200);
        }
        
        this.currentIndex = index;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize lightbox
    new Lightbox();
    
    // Initialize image galleries
    const galleries = document.querySelectorAll('.project-gallery');
    galleries.forEach(gallery => {
        new ImageGallery(gallery);
    });
    
    // Initialize thumbnail click handlers
    const thumbnails = document.querySelectorAll('.gallery-thumbnails .thumbnail');
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', function() {
            const imageUrl = this.dataset.image;
            const mainImage = document.getElementById('main-image');
            
            if (mainImage && imageUrl) {
                // Update active thumbnail
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Update main image with fade effect
                mainImage.style.opacity = '0';
                setTimeout(() => {
                    mainImage.src = imageUrl;
                    mainImage.style.opacity = '1';
                }, 200);
            }
        });
    });
});

// Export for use in other modules
window.Lightbox = Lightbox;
window.ImageGallery = ImageGallery;