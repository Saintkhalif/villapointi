// Component-specific JavaScript

// Project Grid Component
class ProjectGrid {
    constructor(containerId, projects) {
        this.container = document.getElementById(containerId);
        this.projects = projects;
        this.filteredProjects = [...projects];
    }
    
    render() {
        if (!this.container) return;
        
        if (this.filteredProjects.length === 0) {
            this.container.innerHTML = `
                <div class="no-projects">
                    <i class="fas fa-search fa-3x"></i>
                    <h3>No projects found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                </div>
            `;
            return;
        }
        
        this.container.innerHTML = this.filteredProjects.map(project => `
            <div class="project-card" data-category="${project.category}" data-type="${project.type}">
                <div class="project-image" style="background-image: url('${project.images[0]}')">
                    <div class="project-overlay">
                        <a href="project-detail.html?id=${project.id}" class="btn btn-primary">View Details</a>
                    </div>
                </div>
                <div class="project-content">
                    <div class="project-meta">
                        <span class="project-category">${formatCategory(project.category)}</span>
                        <span class="project-reference">${project.reference}</span>
                    </div>
                    <h3>${project.name}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${project.location}</span>
                    </div>
                    <div class="project-actions">
                        <a href="project-detail.html?id=${project.id}" class="btn btn-outline">View Project</a>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    filterByCategory(category) {
        if (category === 'all') {
            this.filteredProjects = [...this.projects];
        } else {
            this.filteredProjects = this.projects.filter(project => project.category === category);
        }
        this.render();
    }
    
    filterByType(type) {
        if (type === 'all') {
            this.filteredProjects = [...this.projects];
        } else {
            this.filteredProjects = this.projects.filter(project => project.type === type);
        }
        this.render();
    }
    
    search(query) {
        if (!query) {
            this.filteredProjects = [...this.projects];
        } else {
            this.filteredProjects = searchProjects(query);
        }
        this.render();
    }
}

// Image Carousel Component
class ImageCarousel {
    constructor(containerId, images) {
        this.container = document.getElementById(containerId);
        this.images = images;
        this.currentIndex = 0;
    }
    
    render() {
        if (!this.container) return;
        
        this.container.innerHTML = `
            <div class="carousel-container">
                <div class="carousel-main">
                    <img src="${this.images[this.currentIndex]}" alt="Project image ${this.currentIndex + 1}" class="carousel-image">
                    <button class="carousel-nav carousel-prev" onclick="carousel.prev()">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <button class="carousel-nav carousel-next" onclick="carousel.next()">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
                <div class="carousel-thumbnails">
                    ${this.images.map((image, index) => `
                        <img src="${image}" 
                             alt="Thumbnail ${index + 1}" 
                             class="thumbnail ${index === this.currentIndex ? 'active' : ''}"
                             onclick="carousel.goTo(${index})">
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    next() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.render();
    }
    
    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.render();
    }
    
    goTo(index) {
        this.currentIndex = index;
        this.render();
    }
}

// Initialize designs page functionality
function initializeDesignsPage() {
    const searchInput = document.getElementById('designSearch');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectGrid = new ProjectGrid('designsGrid', getProjectsByCategory('designs'));
    
    projectGrid.render();
    
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            projectGrid.search(e.target.value);
        });
    }
    
    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter projects
            const filterValue = button.getAttribute('data-filter');
            projectGrid.filterByType(filterValue);
        });
    });
}

// Initialize category pages
function initializeCategoryPage(category) {
    const projectGrid = new ProjectGrid('projectsGrid', getProjectsByCategory(category));
    projectGrid.render();
}

// Load project detail
function loadProjectDetail() {
    const projectId = parseInt(getUrlParameter('id'));
    const project = projects.find(p => p.id === projectId);
    
    if (!project) {
        window.location.href = 'index.html';
        return;
    }
    
    // Update page title
    document.title = `${project.name} - Villapoint International Group`;
    
    // Render project details
    const container = document.getElementById('projectDetail');
    if (container) {
        container.innerHTML = `
            <div class="project-hero">
                <div class="project-carousel">
                    <div id="projectCarousel"></div>
                </div>
                <div class="project-info">
                    <div class="project-header">
                        <span class="project-category">${formatCategory(project.category)}</span>
                        <h1>${project.name}</h1>
                        <div class="project-reference">
                            <strong>Reference:</strong> ${project.reference}
                        </div>
                    </div>
                    <div class="project-description">
                        <p>${project.fullDescription}</p>
                    </div>
                    <div class="project-meta-grid">
                        <div class="meta-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <div>
                                <strong>Location</strong>
                                <span>${project.location}</span>
                            </div>
                        </div>
                        ${project.price ? `
                        <div class="meta-item">
                            <i class="fas fa-tag"></i>
                            <div>
                                <strong>Price</strong>
                                <span>${project.price}</span>
                            </div>
                        </div>
                        ` : ''}
                        ${project.size ? `
                        <div class="meta-item">
                            <i class="fas fa-arrows-alt"></i>
                            <div>
                                <strong>Size</strong>
                                <span>${project.size}</span>
                            </div>
                        </div>
                        ` : ''}
                        ${project.bedrooms ? `
                        <div class="meta-item">
                            <i class="fas fa-bed"></i>
                            <div>
                                <strong>Bedrooms</strong>
                                <span>${project.bedrooms}</span>
                            </div>
                        </div>
                        ` : ''}
                    </div>
                    <div class="project-actions">
                        <button class="btn btn-whatsapp" onclick="requestQuote('${project.name}', '${project.reference}')">
                            <i class="fab fa-whatsapp"></i>
                            Request Quote on WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Initialize carousel
        const carousel = new ImageCarousel('projectCarousel', project.images);
        carousel.render();
        window.carousel = carousel; // Make it globally available for onclick handlers
    }
}