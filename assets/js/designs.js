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
                title: 'Modern 5BR Pitched Roof',
                category: '5br',
                price: 6000000,
                priceDisplay: 'MERU FARM KITALE',
                images: [
                    'assets/images/Kitale/1.jpg',
                    'assets/images/Kitale/2.jpg',
                    'assets/images/Kitale/3.jpg',
                    'assets/images/Kitale/4.jpg'
                ],
                bedrooms: 5,
                bathrooms: 5,
                floors: 2,
                area: '4500 sqft',
                plotSize: '0.25 Acres',
                garage: '2 Cars',
                description: 'This exquisite modern family home combines contemporary architecture with functional family living. Featuring an open-plan design, premium finishes, and energy-efficient features that create the perfect environment for family life and entertainment.',
                features: [
                    'Sunken living room and mini-lounge',
                    'Closed kitchen with pantry',
                    '2 Master bedrooms with walk-in closet and en-suite bathroom',
                    'Family / prayer room with terrace',
                    '3 all ensuite guest rooms',
                    'Laundry'
                ]
            },
            {
                id: 'VP-DES-002',
                title: 'Luxury 5BR Flatroof',
                category: '5br',
                price: 12500000,
                priceDisplay: 'KERARAPON',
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
                area: '520 m²',
                plotSize: '0.35 Acres',
                garage: '3 Cars',
                description: 'An exceptional luxury villa designed for those who appreciate the finer things in life. This property features premium materials, sophisticated design elements, and unparalleled attention to detail throughout.',
                features: [
                    'Double volume living room ',
                    'Ensuite SQ with laundry area and airing space',
                    'Kitchen,breakfast nook and pantry',
                    'Pool terrace with changing room',
                    'Ensuite master bedroom with walk-in closet and balcony',
                    '3 ensuite childrens bedrooms',
                    'Family area with terrace'
                ]
            },
          
                      {
                id: 'VP-DES-004',
                title: 'Executive Family Home',
                category: '5br',
                price: 15800000,
                priceDisplay: 'FAMILY HOME',
                images: [
                    'assets/images/caesar/1.jpg',
                    'assets/images/caesar/2.jpg',
                    'assets/images/caesar/3.jpg'
                ],
                bedrooms: 5,
                bathrooms: 6,
                floors: 3,
                area: '5800 sqft',
                plotSize: '0.4 Acres',
                garage: '3 Cars',
                description: 'Magnificent estate home that combines traditional elegance with modern comforts. Perfect for large families who value privacy, space, and sophisticated living in a secure environment.',
                features: [
                    'Double volume living room with breakfast nook',
                    'kitchen and pantry',
                    'Laundry + airing area',
                    'Ensuite DSQ',
                    'Attic bedroom and gym ',
                    'Master bedroom with walk-in closet and balcony',
                    'Family room with terrace'
                ]
            },

            // 4BR Projects (4 projects)
            {
                id: 'VP-DES-005',
                title: '4 BR MODERN VILLA',
                category: '4br',
                price: 6200000,
                priceDisplay: 'PITCHED ROOF',
                images: [
                    'assets/images/4Br/PROF MWAMZANDI/1.JPG',
                    'assets/images/4Br/PROF MWAMZANDI/2.JPG',
                    'assets/images/4Br/PROF MWAMZANDI/3.JPG',
                     'assets/images/4Br/PROF MWAMZANDI/4.JPG',
                      'assets/images/4Br/PROF MWAMZANDI/5.JPG',
                       'assets/images/4Br/PROF MWAMZANDI/6.JPG'
                ],
                bedrooms: 4,
                bathrooms: 3,
                floors: 2,
                area: '518 sq meters',
                plotSize: '0.25 Acres',
                garage: '2 Cars',
                description: 'Elegant family villa that perfectly balances modern aesthetics with practical living. Designed for comfort and style, this home offers spacious rooms and intelligent layout planning.',
                features: [
                    'Living room with dining area',
                    'Master ensuite with walk-in closet and terrace',
                    '3 ensuite bedrooms',
                    'Closed kitchen with terrace',
                    'Laundry area',
                    'Pantry',
                    '2 Car garage'
                ]
            },
           
            {
                id: 'VP-DES-007',
                title: 'Classic 4BR Family Home',
                category: '4br',
                price: 5900000,
                priceDisplay: '4 BEDROOM WITH DSQ',
                images: [
                    'assets/images/4Br/kefa/1.jpg',
                    'assets/images/4Br/kefa/2.jpg',
                    'assets/images/4Br/kefa/3.jpg'
                ],
                bedrooms: 4,
                bathrooms: 3,
                floors: 2,
                area: '3400 sqft',
                plotSize: '0.19 Acres',
                garage: '2 Cars',
                description: 'Timeless family home design that combines traditional aesthetics with modern functionality. Warm and inviting spaces perfect for creating lasting family memories.',
                features: [
                    'Master bedroom with balcony',
                    '2 guest bedrooms with balconies',
                    'Dining,kitchen area and lounge',
                    'Spacious laundy area',
                    'DSQ',
                    'Photo/trophy cabinet',
                    'Family room with balcony'
                ]
            },
            {
                id: 'VP-DES-008',
                title: 'Executive 4BR Residence',
                category: '4br',
                price: 7200000,
                priceDisplay: '',
                images: [
                    'assets/images/4Br/ben/1.jpg',
                    'assets/images/4Br/ben/2.jpg',
                    'assets/images/4Br/ben/3.jpg'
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
                priceDisplay: '',
                images: [
                    'assets/images/3Br Maisonattes/eric/1.jpg',
                    'assets/images/3Br Maisonattes/eric/2.jpg',
                    'assets/images/3Br Maisonattes/eric/3.jpg'
                ],
                bedrooms: 3,
                bathrooms: 2,
                floors: 1,
                area: '2800 sqft',
                plotSize: '0.15 Acres',
                garage: '1 Car',
                description: 'Charming home that combines modern design with practical living. Perfect for young families, couples, or those looking for low-maintenance living without compromising on style.',
                features: [
                    'Lounge and dining',
                    'Closed kitchen with pantry and wine rack',
                    '2 ensuite guest bedrooms with terrace ',
                    'Ensuite master bedroom with balcony',
                    'Family room ',
                    'study room with balcony',
                    '2 ensuite childrens bedrooms'
                ]
            },
            {
                id: 'VP-DES-010',
                title: 'Contemporary 3BR Townhouse',
                category: '3br',
                price: 4200000,
                priceDisplay: 'KES 4.2M',
                images: [
                    'assets/images/3Br Maisonattes/jos/1.jpg',
                    'assets/images/3Br Maisonattes/jos/2.jpg',
                    'assets/images/3Br Maisonattes/jos/3.jpg'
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
                priceDisplay: 'KAREN RESIDENCY',
                images: [
                    'assets/images/3Br Maisonattes/mudeizi/1.jpeg',
                    'assets/images/3Br Maisonattes/mudeizi/2.jpeg',
                    'assets/images/3Br Maisonattes/mudeizi/3.jpeg'
                ],
                bedrooms: 3,
                bathrooms: 2,
                floors: 1,
                area: '346 m²',
                plotSize: '0.14 Acres',
                garage: '3 Cars',
                description: 'Clean, minimalist design that focuses on functionality and simplicity. This home proves that less can be more with its thoughtful layout and quality finishes.',
                features: [
                    'Ensuite mastter bedroom',
                    '3 ensuite bedrooms',
                    'Closed kitchen with store',
                    'Lounge, loby and dining area',
                    'Ensuite gym with changing room',
                    
                    'Sustainable building practices'
                ]
            },

            // Commercial Projects (4 projects)
            {
                id: 'VP-DES-013',
                title: 'Naivasha Estate',
                category: 'commercial',
                price: 25000000,
                priceDisplay: '',
                images: [
                    'assets/images/commercials/naivasha/1.jpg',
                    'assets/images/commercials/naivasha/2.jpg',
                    'assets/images/commercials/naivasha/3.jpg'
                ],
                bedrooms: '',
                bathrooms:'' ,
                floors:'' ,
                area: '',
                plotSize: '',
                garage: '',
                description: '',
                features: [
                  'Spacious modern apartment units',
  'Well-designed living and dining areas',
  'Fully fitted kitchens with quality finishes',
  'Comfortable bedrooms with ample storage',
  'Secure gated estate with 24/7 security',
  'Ample parking for residents and visitors',
  'Landscaped green spaces and common areas'
                ]
            },
            {
                id: 'VP-DES-014',
                title: 'Office spaces',
                category: 'commercial',
                price: 18000000,
                priceDisplay: '',
                images: [
                    'assets/images/commercial/3.webp',
                    'assets/images/commercial/1.webp',
                    'assets/images/commercial/2.webp'
                ],
               bedrooms: 5,
bathrooms: 6,
floors: 2,
area: '12000 sqft',
plotSize: '0.4 Acres',
garage: '4 Cars',
description: 'Luxury estate villa designed for upscale family living. Expansive layout offers generous living spaces, premium finishes, and a seamless connection between indoor and outdoor areas within a secure gated estate.',
features: [
  'Spacious ensuite bedrooms',
  'Open-plan living and dining areas',
  'Modern fitted kitchen with pantry',
  'Private garden and outdoor spaces',
  'Secure gated community',
  'Ample parking and driveway space',
  'High-quality finishes throughout'


                ]
            },
            {
                id: 'VP-DES-015',
                title: 'Estate Villas',
                category: 'commercial',
                price: 35000000,
                priceDisplay: '',
                images: [
                    'assets/images/Commercials/1.jpg',
                    'assets/images/Commercials/2.jpg',
                    'assets/images/Commercials/3.jpg'
                    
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
           

            // Apartment Projects (4 projects)
            {
                id: 'VP-DES-017',
                title: 'Luxury Apartment Complex',
                category: 'apartments',
                price: 45000000,
                priceDisplay: '',
                images: [
                    'assets/images/Apartments/Bronxie/1.jpeg',
                    'assets/images/Apartments/Bronxie/2.jpeg',
                    'assets/images/Apartments/Bronxie/4.jpeg',
                    'assets/images/Apartments/Bronxie/3.jpeg'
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
                priceDisplay: '',
                images: [
                    'assets/images/Apartments/flats/1.jpg',
                    'assets/images/Apartments/flats/2.jpg',
                    'assets/images/Apartments/flats/4.jpg',
                    'assets/images/Apartments/flats/5.jpg',
                    'assets/images/Apartments/flats/3.jpg'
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