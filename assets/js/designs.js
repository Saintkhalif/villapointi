// Designs page with realistic data and modal functionality
class DesignsPage {
    constructor() {
        this.currentCategory = '5br';
        this.allProjects = this.loadRealisticProjects();
        
        this.init();
    }
    
    init() {
        this.initCategoryCarousel();
        this.loadProjectsByCategory(this.currentCategory);
        this.initProjectModals();
        this.initCategoryLinks();
    }
    
    // Initialize category carousel
    initCategoryCarousel() {
        const carousel = document.getElementById('category-carousel');
        const container = carousel.querySelector('.carousel-container');
        const slides = carousel.querySelectorAll('.category-slide');
        const indicators = carousel.querySelectorAll('.indicator');
        const prevBtn = carousel.querySelector('.category-prev');
        const nextBtn = carousel.querySelector('.category-next');
        
        let currentSlide = 0;
        
        // Update active slide
        const updateSlide = (index) => {
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });
            
            indicators.forEach((indicator, i) => {
                indicator.classList.toggle('active', i === index);
            });
            
            // Update current category
            const category = slides[index].dataset.category;
            this.currentCategory = category;
            this.loadProjectsByCategory(category);
            
            // Scroll to center the active slide
            const slideWidth = slides[0].offsetWidth + 32;
            container.scrollTo({
                left: index * slideWidth,
                behavior: 'smooth'
            });
        };
        
        // Event listeners
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            updateSlide(currentSlide);
        });
        
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            updateSlide(currentSlide);
        });
        
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentSlide = index;
                updateSlide(currentSlide);
            });
        });
        
        // Click on category slides
        slides.forEach((slide, index) => {
            slide.addEventListener('click', () => {
                currentSlide = index;
                updateSlide(currentSlide);
            });
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                currentSlide = (currentSlide - 1 + slides.length) % slides.length;
                updateSlide(currentSlide);
            } else if (e.key === 'ArrowRight') {
                currentSlide = (currentSlide + 1) % slides.length;
                updateSlide(currentSlide);
            }
        });
    }
    
    // Load projects by category
    loadProjectsByCategory(category) {
        const filteredProjects = this.allProjects.filter(project => project.category === category);
        this.renderProjects(filteredProjects);
        this.updateCategoryInfo(category, filteredProjects.length);
    }
    
    // Update category title and info
    updateCategoryInfo(category, count) {
        const title = document.getElementById('projects-title');
        const subtitle = document.getElementById('projects-subtitle');
        
        const categoryInfo = {
            '5br': { 
                title: '5 Bedroom Homes', 
                subtitle: 'Premium family homes with spacious layouts' 
            },
            '4br': { 
                title: '4 Bedroom Homes', 
                subtitle: 'Comfortable family residences with modern amenities' 
            },
            '3br': { 
                title: '3 Bedroom Homes', 
                subtitle: 'Compact and efficient designs for modern living' 
            },
            'commercial': { 
                title: 'Commercial Buildings', 
                subtitle: 'Professional spaces for business and enterprise' 
            },
            'apartments': { 
                title: 'Apartments', 
                subtitle: 'Multi-unit residential buildings with premium features' 
            }
        };
        
        if (categoryInfo[category]) {
            title.textContent = categoryInfo[category].title;
            subtitle.textContent = `${count} Designs Available - ${categoryInfo[category].subtitle}`;
        }
    }
    
    // Render projects grid
    renderProjects(projects) {
        const grid = document.getElementById('projects-grid');
        grid.innerHTML = '';
        
        if (projects.length === 0) {
            grid.innerHTML = `
                <div class="no-projects" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <i class="fas fa-home" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                    <h3>No Designs Available</h3>
                    <p>Check back soon for new designs in this category</p>
                </div>
            `;
            return;
        }
        
        projects.forEach(project => {
            const projectCard = this.createProjectCard(project);
            grid.appendChild(projectCard);
        });
        
        // Add animation to new cards
        this.animateProjectCards();
    }
    
    // Create project card HTML
    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card stagger-item';
        card.innerHTML = `
            <div class="project-image">
                <img src="${project.images[0]}" alt="${project.title}" loading="lazy">
                <div class="project-overlay">
                    <div class="project-overlay-content">
                        <h3>${project.title}</h3>
                        <p class="project-price">${project.priceDisplay}</p>
                    </div>
                </div>
            </div>
            <div class="project-content">
                <div class="project-header">
                    <h3 class="project-title">${project.title}</h3>
                    <div class="project-meta">
                        <span class="project-price">${project.priceDisplay}</span>
                        <span class="project-id">${project.id}</span>
                    </div>
                </div>
                <div class="project-features">
                    <div class="project-feature">
                        <i class="fas fa-bed"></i>
                        <span>${project.bedrooms} Bedrooms</span>
                    </div>
                    <div class="project-feature">
                        <i class="fas fa-bath"></i>
                        <span>${project.bathrooms} Bathrooms</span>
                    </div>
                    <div class="project-feature">
                        <i class="fas fa-layer-group"></i>
                        <span>${project.floors} Floors</span>
                    </div>
                    <div class="project-feature">
                        <i class="fas fa-ruler-combined"></i>
                        <span>${project.area}</span>
                    </div>
                </div>
                <div class="project-actions">
                    <button class="btn btn-primary view-details-btn" data-project-id="${project.id}">View Details</button>
                    <a href="https://wa.me/254706720933?text=${encodeURIComponent(`Hi Villapoint — I'm interested in ${project.title} (${project.id}). My name: [Name], Contact: [Phone]`)}" 
                       class="btn btn-outline" target="_blank">
                        <i class="fab fa-whatsapp"></i>
                    </a>
                </div>
            </div>
        `;
        return card;
    }
    
    // Initialize project modals
    initProjectModals() {
        const modal = document.getElementById('project-modal');
        const closeBtn = document.getElementById('project-modal-close');
        
        // Close modal
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Add event listeners to view details buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('view-details-btn')) {
                const projectId = e.target.dataset.projectId;
                this.openProjectModal(projectId);
            }
        });
    }
    
    // Open project modal with details
    openProjectModal(projectId) {
        const project = this.allProjects.find(p => p.id === projectId);
        if (!project) return;
        
        const modalBody = document.getElementById('project-modal-body');
        modalBody.innerHTML = this.createProjectModalContent(project);
        
        // Initialize gallery functionality
        this.initModalGallery(project);
        
        // Show modal
        const modal = document.getElementById('project-modal');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Create project modal content
    createProjectModalContent(project) {
        return `
            <div class="project-modal-layout">
                <div class="project-modal-gallery">
                    <div class="project-modal-main-image">
                        <img src="${project.images[0]}" alt="${project.title}" id="modal-main-image">
                    </div>
                    <div class="project-modal-thumbnails" id="modal-thumbnails">
                        ${project.images.map((image, index) => `
                            <div class="project-modal-thumbnail ${index === 0 ? 'active' : ''}" data-image="${image}">
                                <img src="${image}" alt="${project.title} - View ${index + 1}">
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="project-modal-details">
                    <div class="project-modal-header">
                        <h1 class="project-modal-title">${project.title}</h1>
                        <div class="project-modal-meta">
                            <span class="project-modal-price">${project.priceDisplay}</span>
                            <span class="project-modal-category">${this.getCategoryName(project.category)}</span>
                        </div>
                        <p class="project-modal-description">${project.description}</p>
                    </div>
                    
                    <div class="project-modal-features">
                        <h3>Key Features</h3>
                        <ul class="project-modal-features-list">
                            ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="project-modal-specs">
                        <div class="project-modal-spec">
                            <i class="fas fa-ruler-combined"></i>
                            <div class="project-modal-spec-content">
                                <span class="project-modal-spec-label">Total Area</span>
                                <span class="project-modal-spec-value">${project.area}</span>
                            </div>
                        </div>
                        <div class="project-modal-spec">
                            <i class="fas fa-bed"></i>
                            <div class="project-modal-spec-content">
                                <span class="project-modal-spec-label">Bedrooms</span>
                                <span class="project-modal-spec-value">${project.bedrooms}</span>
                            </div>
                        </div>
                        <div class="project-modal-spec">
                            <i class="fas fa-bath"></i>
                            <div class="project-modal-spec-content">
                                <span class="project-modal-spec-label">Bathrooms</span>
                                <span class="project-modal-spec-value">${project.bathrooms}</span>
                            </div>
                        </div>
                        <div class="project-modal-spec">
                            <i class="fas fa-layer-group"></i>
                            <div class="project-modal-spec-content">
                                <span class="project-modal-spec-label">Floors</span>
                                <span class="project-modal-spec-value">${project.floors}</span>
                            </div>
                        </div>
                        <div class="project-modal-spec">
                            <i class="fas fa-car"></i>
                            <div class="project-modal-spec-content">
                                <span class="project-modal-spec-label">Garage</span>
                                <span class="project-modal-spec-value">${project.garage}</span>
                            </div>
                        </div>
                        <div class="project-modal-spec">
                            <i class="fas fa-home"></i>
                            <div class="project-modal-spec-content">
                                <span class="project-modal-spec-label">Plot Size</span>
                                <span class="project-modal-spec-value">${project.plotSize}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="project-modal-actions">
                        <a href="https://wa.me/254706720933?text=${encodeURIComponent(`Hi Villapoint — I'm interested in ${project.title} (${project.id}). My name: [Name], Contact: [Phone]`)}" 
                           class="btn btn-primary" target="_blank">
                            <i class="fab fa-whatsapp"></i> WhatsApp Inquiry
                        </a>
                        <button class="btn btn-secondary get-quote-btn" data-project-id="${project.id}">
                            <i class="fas fa-file-alt"></i> Get Quote
                        </button>
                        <a href="tel:+254721401127" class="btn btn-outline">
                            <i class="fas fa-phone"></i> Call Now
                        </a>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Initialize modal gallery functionality
    initModalGallery(project) {
        const thumbnails = document.querySelectorAll('.project-modal-thumbnail');
        const mainImage = document.getElementById('modal-main-image');
        
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                const imageSrc = thumb.dataset.image;
                mainImage.src = imageSrc;
                
                // Update active thumbnail
                thumbnails.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
        });
    }
    
    // Initialize category links in footer
    initCategoryLinks() {
        const categoryLinks = document.querySelectorAll('a[data-category]');
        categoryLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const category = link.dataset.category;
                this.currentCategory = category;
                
                // Find and activate the corresponding slide
                const slides = document.querySelectorAll('.category-slide');
                const indicators = document.querySelectorAll('.indicator');
                
                slides.forEach((slide, index) => {
                    if (slide.dataset.category === category) {
                        slide.classList.add('active');
                        indicators[index].classList.add('active');
                        
                        // Scroll to this slide
                        const container = document.querySelector('.category-carousel .carousel-container');
                        const slideWidth = slides[0].offsetWidth + 32;
                        container.scrollTo({
                            left: index * slideWidth,
                            behavior: 'smooth'
                        });
                    } else {
                        slide.classList.remove('active');
                        indicators[index].classList.remove('active');
                    }
                });
                
                this.loadProjectsByCategory(category);
                
                // Scroll to projects section
                document.getElementById('projects-title').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
    }
    
    // Animate project cards on load
    animateProjectCards() {
        const cards = document.querySelectorAll('.stagger-item');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animated');
            }, index * 100);
        });
    }
    
    // Get category name from slug
    getCategoryName(categorySlug) {
        const categories = {
            '5br': '5BR Homes',
            '4br': '4BR Homes', 
            '3br': '3BR Homes',
            'commercial': 'Commercial Buildings',
            'apartments': 'Apartments'
        };
        return categories[categorySlug] || categorySlug;
    }
    
    //Projects data with images
    loadRealisticProjects() {
        return [
            // 5BR Projects
            {
                id: 'VP-DES-001',
                title: 'Modern 7BR Pitched Roof',
                category: '5br',
                price: 6000000,
                priceDisplay: 'KES 60M',
                images: [
                    'assets/images/Kitale/1.jpg',
                    'assets/images/Kitale/2.jpg',
                    'assets/images/Kitale/3.jpg',
                    'assets/images/Kitale/4.jpg'
                ],
                bedrooms: 7,
                bathrooms: 4,
                floors: 2,
                area: '4500 sqft',
                plotSize: '0.25 Acres',
                garage: '3 Cars',
                description: 'This exquisite modern family home combines contemporary architecture with functional family living. Featuring an open-plan design, premium finishes, and energy-efficient features that create the perfect environment for family life and entertainment.',
                features: [
                    'Spacious open-plan living and dining area',
                    'Modern kitchen with premium appliances',
                    'Master suite with walk-in closet and en-suite bathroom',
                    'Energy-efficient design with solar readiness',
                    'Outdoor entertainment area with covered patio',
                    'Double garage with automated doors',
                    'Smart home technology integration'
                ]
            },
            {
                id: 'VP-DES-002',
                title: 'Luxury 5BR Flatroof',
                category: '5br',
                price: 12500000,
                priceDisplay: 'KES 12.5M',
                images: [
                    'assets/images/machakos/1.jpg',
                    'assets/images/machakos/2.jpg',
                    'assets/images/machakos/3.jpg',
                    'assets/images/machakos/4.jpg',
                    'assets/images/machakos/5.jpg',
                    'assets/images/machakos/6.jpg'
                ],
                bedrooms: 5,
                bathrooms: 5,
                floors: 2,
                area: '5200 sqft',
                plotSize: '0.35 Acres',
                garage: '3 Cars',
                description: 'An exceptional luxury villa designed for those who appreciate the finer things in life. This property features premium materials, sophisticated design elements, and unparalleled attention to detail throughout.',
                features: [
                    'Grand entrance with double-height ceiling',
                    'Home theater and entertainment room',
                    'Swimming pool and outdoor kitchen',
                    'Staff quarters and separate entrance',
                    'Wine cellar and bar area',
                    'Smart home automation system',
                    'Landscaped gardens with irrigation'
                ]
            },
            {
                id: 'VP-DES-003',
                title: '5BR Bungalow',
                category: '5br',
                price: 9800000,
                priceDisplay: 'KES 9.8M',
                images: [
                    'assets/images/mogusu/1.jpg',
                  'assets/images/mogusu/2.jpg',
                  'assets/images/mogusu/3.jpg',
                  'assets/images/mogusu/4.jpg'
                ],
                bedrooms: 5,
                bathrooms: 4,
                floors: 2,
                area: '4800 sqft',
                plotSize: '0.28 Acres',
                garage: '2 Cars',
                description: 'Sleek contemporary design meets functional family living in this stunning 5-bedroom residence. Clean lines, abundant natural light, and innovative space planning create a harmonious living environment.',
                features: [
                    'Floor-to-ceiling windows throughout',
                    'Open concept living spaces',
                    'Rooftop terrace with panoramic views',
                    'Home office with separate entrance',
                    'Energy-efficient building materials',
                    'Minimalist interior design aesthetic',
                    'Integrated smart lighting system'
                ]
            },
                      {
                id: 'VP-DES-004',
                title: 'Executive Family Home',
                category: '5br',
                price: 15800000,
                priceDisplay: 'KES 15.8M',
                images: [
                    'assets/images/caesar/1.jpg',
                    'assets/images/caesar/2.jpg',
                    'assets/images/caesar/3.jpg'
                ],
                bedrooms: 5,
                bathrooms: 4,
                floors: 2,
                area: '5800 sqft',
                plotSize: '0.4 Acres',
                garage: '3 Cars',
                description: 'Magnificent estate home that combines traditional elegance with modern comforts. Perfect for large families who value privacy, space, and sophisticated living in a secure environment.',
                features: [
                    'Formal living and dining rooms with fireplace',
                    'Library and study area with custom shelving',
                    'Guest suite with private entrance and kitchenette',
                    'Covered veranda and multiple patio areas',
                    'Three-car garage with workshop space',
                    'Comprehensive security system with CCTV',
                    'Mature landscaping with water features'
                ]
            },

            // 4BR Projects (4 projects)
            {
                id: 'VP-DES-005',
                title: '4 BR MAISONETTE',
                category: '4br',
                price: 6200000,
                priceDisplay: 'KES 40M',
                images: [
                    'assets/images/migaa/1.jpg',
                    'assets/images/migaa/2.jpg',
                    'assets/images/migaa/3.jpg',
                     'assets/images/migaa/5.jpg',
                      'assets/images/migaa/6.jpg',
                       'assets/images/migaa/7.jpg'
                ],
                bedrooms: 4,
                bathrooms: 3,
                floors: 2,
                area: '518 sq meters',
                plotSize: '0.25 Acres',
                garage: '2 Cars',
                description: 'Elegant family villa that perfectly balances modern aesthetics with practical living. Designed for comfort and style, this home offers spacious rooms and intelligent layout planning.',
                features: [
                    'Double volume living room',
                    'Gourmet kitchen & Dining room ',
                    'Master bedroom with private balcony',
                    'Ensuite bedrooms with private balconies',
                    'Walk-in closets',
                    'Dedicated home office space',
                    '3 servants quarters'
                ]
            },
            {
                id: 'VP-DES-006',
                title: 'Contemporary 4BR Duplex',
                category: '4br',
                price: 5500000,
                priceDisplay: 'KES 5.5M',
                images: [
                    'assets/images/caesar/1.jpg'
                    
                ],
                bedrooms: 4,
                bathrooms: 3,
                floors: 2,
                area: '3200 sqft',
                plotSize: '0.18 Acres',
                garage: '2 Cars',
                description: 'Smart two-story design that maximizes space and functionality. Perfect for growing families who need separate living and sleeping zones with modern amenities.',
                features: [
                    'Separate living and sleeping zones',
                    'Private balcony for master bedroom',
                    'Open-plan kitchen and family room',
                    'Powder room on ground floor',
                    'Built-in entertainment center',
                    'Energy-star rated appliances',
                    'Low-maintenance exterior finishes'
                ]
            },
            {
                id: 'VP-DES-007',
                title: 'Classic 4BR Family Home',
                category: '4br',
                price: 5900000,
                priceDisplay: 'KES 5.9M',
                images: [
                    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 4,
                bathrooms: 3,
                floors: 2,
                area: '3400 sqft',
                plotSize: '0.19 Acres',
                garage: '2 Cars',
                description: 'Timeless family home design that combines traditional aesthetics with modern functionality. Warm and inviting spaces perfect for creating lasting family memories.',
                features: [
                    'Formal dining room for special occasions',
                    'Cozy family room with fireplace',
                    'Breakfast nook in kitchen area',
                    'Spacious walk-in pantry',
                    'Linen storage closets throughout',
                    'Charming front porch seating',
                    'Mature tree landscaping'
                ]
            },
            {
                id: 'VP-DES-008',
                title: 'Executive 4BR Residence',
                category: '4br',
                price: 7200000,
                priceDisplay: 'KES 7.2M',
                images: [
                    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 4,
                bathrooms: 4,
                floors: 2,
                area: '3900 sqft',
                plotSize: '0.24 Acres',
                garage: '2 Cars',
                description: 'Sophisticated executive home designed for both comfortable family living and professional entertaining. Premium finishes and thoughtful details throughout.',
                features: [
                    'Home office with separate entrance',
                    'Wet bar in main living area',
                    'Walk-in closets in all bedrooms',
                    'Outdoor kitchen and dining area',
                    'Comprehensive security system',
                    'Three-zone HVAC system',
                    'Professional landscaping design'
                ]
            },

            // 3BR Projects (4 projects)
            {
                id: 'VP-DES-009',
                title: 'Modern 3BR Bungalow',
                category: '3br',
                price: 4800000,
                priceDisplay: 'KES 4.8M',
                images: [
                    'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 3,
                bathrooms: 2,
                floors: 1,
                area: '2800 sqft',
                plotSize: '0.15 Acres',
                garage: '1 Car',
                description: 'Charming single-story home that combines modern design with practical living. Perfect for young families, couples, or those looking for low-maintenance living without compromising on style.',
                features: [
                    'Open plan living and dining area',
                    'Modern kitchen with breakfast bar',
                    'Three well-proportioned bedrooms',
                    'Covered veranda for outdoor living',
                    'Energy efficient design and materials',
                    'Low maintenance exterior finishes',
                    'Ample natural light throughout'
                ]
            },
            {
                id: 'VP-DES-010',
                title: 'Contemporary 3BR Townhouse',
                category: '3br',
                price: 4200000,
                priceDisplay: 'KES 4.2M',
                images: [
                    'https://images.unsplash.com/photo-1605146769289-440113cc3d00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 3,
                bathrooms: 2,
                floors: 2,
                area: '2400 sqft',
                plotSize: '0.12 Acres',
                garage: '1 Car',
                description: 'Smart and efficient townhouse design perfect for urban living. Maximizes space utilization while providing all the comforts of a larger home in a compact footprint.',
                features: [
                    'Smart space utilization throughout',
                    'Low maintenance building materials',
                    'Energy-efficient windows and insulation',
                    'Compact and efficient laundry area',
                    'Creative storage optimization',
                    'Affordable premium finishes',
                    'Private outdoor space'
                ]
            },
            {
                id: 'VP-DES-011',
                title: 'Minimalist 3BR Home',
                category: '3br',
                price: 4500000,
                priceDisplay: 'KES 4.5M',
                images: [
                    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 3,
                bathrooms: 2,
                floors: 1,
                area: '2600 sqft',
                plotSize: '0.14 Acres',
                garage: '1 Car',
                description: 'Clean, minimalist design that focuses on functionality and simplicity. This home proves that less can be more with its thoughtful layout and quality finishes.',
                features: [
                    'Clean lines and simple forms',
                    'Quality over quantity approach',
                    'Easy to maintain and clean',
                    'Focus on natural materials',
                    'Uncluttered living spaces',
                    'Efficient use of every square foot',
                    'Sustainable building practices'
                ]
            },
            {
                id: 'VP-DES-012',
                title: 'Cozy 3BR Cottage',
                category: '3br',
                price: 3900000,
                priceDisplay: 'KES 3.9M',
                images: [
                    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 3,
                bathrooms: 2,
                floors: 1,
                area: '2200 sqft',
                plotSize: '0.1 Acres',
                garage: '1 Car',
                description: 'Charming cottage-style home that offers warmth and character. Perfect for those who appreciate traditional design with modern comforts in a manageable size.',
                features: [
                    'Charming cottage aesthetic',
                    'Warm and inviting interior',
                    'Perfect for small families',
                    'Low maintenance requirements',
                    'Energy efficient design',
                    'Cozy outdoor living spaces',
                    'Traditional with modern amenities'
                ]
            },

            // Commercial Projects (4 projects)
            {
                id: 'VP-DES-013',
                title: 'Modern Office Complex',
                category: 'commercial',
                price: 25000000,
                priceDisplay: 'KES 25M',
                images: [
                    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 0,
                bathrooms: 8,
                floors: 4,
                area: '15000 sqft',
                plotSize: '0.5 Acres',
                garage: '20 Cars',
                description: 'State-of-the-art office complex designed for modern businesses. Features flexible workspace configurations, premium amenities, and sustainable design principles.',
                features: [
                    'Flexible office space configurations',
                    'Modern meeting and conference rooms',
                    'Professional reception and lobby area',
                    'Staff facilities and break rooms',
                    'Ample parking with security',
                    'Landscaped outdoor areas',
                    'LEED certified sustainable design'
                ]
            },
            {
                id: 'VP-DES-014',
                title: 'Law firm Office space',
                category: 'commercial',
                price: 18000000,
                priceDisplay: 'KES 8M',
                images: [
                    '',
                    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 0,
                bathrooms: 6,
                floors: 2,
                area: '12000 sqft',
                plotSize: '0.4 Acres',
                garage: '15 Cars',
                description: 'Vibrant retail shopping plaza designed to attract customers and support business growth. Strategic layout maximizes retail visibility and customer flow.',
                features: [
                    'Strategic storefront visibility',
                    'High customer traffic design',
                    'Modern retail space layouts',
                    'Shared common areas',
                    'Adequate parking facilities',
                    'Security and surveillance systems',
                    'Flexible unit configurations'
                ]
            },
            {
                id: 'VP-DES-015',
                title: 'Mixed-Use Development',
                category: 'commercial',
                price: 35000000,
                priceDisplay: 'KES 35M',
                images: [
                    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 12,
                bathrooms: 16,
                floors: 6,
                area: '30000 sqft',
                plotSize: '0.8 Acres',
                garage: '40 Cars',
                description: 'Innovative mixed-use development combining commercial spaces with residential units. Creates vibrant, walkable communities with everything residents need nearby.',
                features: [
                    'Commercial ground floor spaces',
                    'Residential upper floors',
                    'Shared amenities and facilities',
                    'Underground parking garage',
                    'Retail and office combinations',
                    'Community gathering spaces',
                    'Sustainable urban design'
                ]
            },
            {
                id: 'VP-DES-016',
                title: 'Industrial Warehouse',
                category: 'commercial',
                price: 22000000,
                priceDisplay: 'KES 22M',
                images: [
                    'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 0,
                bathrooms: 4,
                floors: 1,
                area: '25000 sqft',
                plotSize: '1.2 Acres',
                garage: 'Loading Docks',
                description: 'Functional industrial warehouse designed for manufacturing, storage, and distribution. Built to accommodate heavy equipment and efficient logistics operations.',
                features: [
                    'High ceiling clearance for storage',
                    'Loading docks and bay doors',
                    'Office and administrative spaces',
                    'Heavy-duty flooring and structure',
                    'Utility and mechanical rooms',
                    'Security and access control',
                    'Expandable design for growth'
                ]
            },

            // Apartment Projects (4 projects)
            {
                id: 'VP-DES-017',
                title: 'Luxury Apartment Complex',
                category: 'apartments',
                price: 45000000,
                priceDisplay: 'KES 45M',
                images: [
                    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 24,
                bathrooms: 24,
                floors: 8,
                area: '35000 sqft',
                plotSize: '0.6 Acres',
                garage: '30 Cars',
                description: 'Premium apartment complex offering luxury living with resort-style amenities. Designed for discerning residents who value comfort, security, and community.',
                features: [
                    '24 luxury apartment units',
                    'Swimming pool and fitness center',
                    '24/7 security and concierge',
                    'Underground parking facility',
                    'Community lounge and BBQ area',
                    'Landscaped gardens and courtyards',
                    'Premium finishes throughout'
                ]
            },
            {
                id: 'VP-DES-018',
                title: 'Modern Studio Apartments',
                category: 'apartments',
                price: 18000000,
                priceDisplay: 'KES 18M',
                images: [
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 16,
                bathrooms: 16,
                floors: 4,
                area: '12000 sqft',
                plotSize: '0.3 Acres',
                garage: '16 Cars',
                description: 'Efficient studio apartment building perfect for students, young professionals, and urban dwellers. Smart design maximizes small spaces without compromising comfort.',
                features: [
                    '16 efficient studio units',
                    'Shared laundry facilities',
                    'Secure entry system',
                    'Bicycle storage area',
                    'Community rooftop terrace',
                    'High-speed internet ready',
                    'Proximity to public transport'
                ]
            },
            {
                id: 'VP-DES-019',
                title: 'Family Apartment Block',
                category: 'apartments',
                price: 32000000,
                priceDisplay: 'KES 32M',
                images: [
                    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 18,
                bathrooms: 18,
                floors: 5,
                area: '28000 sqft',
                plotSize: '0.45 Acres',
                garage: '25 Cars',
                description: 'Family-oriented apartment building with larger units and family-friendly amenities. Perfect for growing families seeking community living with privacy.',
                features: [
                    '18 family-sized apartments',
                    'Childrens play area and playground',
                    'Secure underground parking',
                    'Pet-friendly policies',
                    'Community room for events',
                    'On-site management office',
                    'Family-oriented amenities'
                ]
            },
            {
                id: 'VP-DES-020',
                title: 'Boutique Apartment Building',
                category: 'apartments',
                price: 28000000,
                priceDisplay: 'KES 28M',
                images: [
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
                ],
                bedrooms: 12,
                bathrooms: 12,
                floors: 4,
                area: '18000 sqft',
                plotSize: '0.35 Acres',
                garage: '18 Cars',
                description: 'Intimate boutique apartment building offering personalized living experiences. Smaller scale allows for attention to detail and unique architectural character.',
                features: [
                    '12 unique apartment designs',
                    'Boutique scale and intimacy',
                    'High-end finishes throughout',
                    'Private balconies or patios',
                    'Landscaped courtyard garden',
                    'Secure parking with EV charging',
                    'Personalized resident services'
                ]
            }
        ];
    }
}

// Initialize designs page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new DesignsPage();
    
    // Add event listener for get quote buttons in modals
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('get-quote-btn')) {
            const projectId = e.target.dataset.projectId;
            alert(`Quote request for project ${projectId} has been noted. Our team will contact you shortly.`);
        }
    });
});