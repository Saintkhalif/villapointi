// Filtering and sorting functionality for designs and properties

class FilterSystem {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        this.options = {
            itemsPerPage: options.itemsPerPage || 12,
            ...options
        };
        
        this.currentFilter = 'all';
        this.currentSort = 'newest';
        this.currentPage = 1;
        this.allItems = [];
        this.filteredItems = [];
        
        this.init();
    }
    
    init() {
        this.loadItems();
        this.setupEventListeners();
        this.applyFilters();
    }
    
    loadItems() {
        // Sample data - in production, this would come from an API
        this.allItems = [
            {
                id: 'VP-DES-001',
                title: 'Modern 5BR Family Home',
                category: '5br',
                price: 8500000,
                priceDisplay: 'KES 8.5M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 5,
                bathrooms: 4,
                floors: 2,
                area: '4500 sqft',
                date: '2023-10-15',
                featured: true
            },
            {
                id: 'VP-DES-002',
                title: 'Luxury 4BR Villa',
                category: '4br',
                price: 6200000,
                priceDisplay: 'KES 6.2M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 4,
                bathrooms: 3,
                floors: 2,
                area: '3800 sqft',
                date: '2023-09-20',
                featured: false
            },
            {
                id: 'VP-DES-003',
                title: 'Contemporary 3BR House',
                category: '3br',
                price: 4800000,
                priceDisplay: 'KES 4.8M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 3,
                bathrooms: 2,
                floors: 1,
                area: '2800 sqft',
                date: '2023-11-05',
                featured: true
            },
            {
                id: 'VP-DES-004',
                title: 'Commercial Office Building',
                category: 'commercial',
                price: 15000000,
                priceDisplay: 'KES 15M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 0,
                bathrooms: 6,
                floors: 3,
                area: '12000 sqft',
                date: '2023-08-12',
                featured: false
            },
            {
                id: 'VP-DES-005',
                title: 'Modern Apartment Block',
                category: 'apartments',
                price: 22000000,
                priceDisplay: 'KES 22M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 12,
                bathrooms: 12,
                floors: 4,
                area: '18000 sqft',
                date: '2023-07-30',
                featured: true
            },
            {
                id: 'VP-DES-006',
                title: 'Executive 5BR Mansion',
                category: '5br',
                price: 12500000,
                priceDisplay: 'KES 12.5M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 5,
                bathrooms: 5,
                floors: 3,
                area: '6200 sqft',
                date: '2023-10-28',
                featured: false
            },
            {
                id: 'VP-DES-007',
                title: 'Family 4BR Bungalow',
                category: '4br',
                price: 5500000,
                priceDisplay: 'KES 5.5M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 4,
                bathrooms: 3,
                floors: 1,
                area: '3200 sqft',
                date: '2023-09-15',
                featured: false
            },
            {
                id: 'VP-DES-008',
                title: 'Compact 3BR Home',
                category: '3br',
                price: 4200000,
                priceDisplay: 'KES 4.2M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 3,
                bathrooms: 2,
                floors: 1,
                area: '2400 sqft',
                date: '2023-11-20',
                featured: true
            },
            {
                id: 'VP-DES-009',
                title: 'Retail Shopping Complex',
                category: 'commercial',
                price: 18000000,
                priceDisplay: 'KES 18M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 0,
                bathrooms: 8,
                floors: 2,
                area: '15000 sqft',
                date: '2023-08-05',
                featured: false
            },
            {
                id: 'VP-DES-010',
                title: 'Luxury Apartment Suite',
                category: 'apartments',
                price: 9500000,
                priceDisplay: 'KES 9.5M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 3,
                bathrooms: 2,
                floors: 1,
                area: '1800 sqft',
                date: '2023-10-10',
                featured: true
            },
            {
                id: 'VP-DES-011',
                title: 'Grand 5BR Estate',
                category: '5br',
                price: 15800000,
                priceDisplay: 'KES 15.8M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 5,
                bathrooms: 4,
                floors: 2,
                area: '5800 sqft',
                date: '2023-07-22',
                featured: false
            },
            {
                id: 'VP-DES-012',
                title: 'Modern 4BR Duplex',
                category: '4br',
                price: 6800000,
                priceDisplay: 'KES 6.8M',
                image: 'assets/images/placeholder.jpg',
                bedrooms: 4,
                bathrooms: 3,
                floors: 2,
                area: '3600 sqft',
                date: '2023-11-12',
                featured: true
            }
        ];
    }
    
    setupEventListeners() {
        // Filter buttons
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Update active button
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                this.currentFilter = btn.dataset.filter;
                this.currentPage = 1;
                this.applyFilters();
            });
        });
        
        // Sort select
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.currentSort = e.target.value;
                this.applyFilters();
            });
        }
        
        // Load more button
        const loadMoreBtn = document.getElementById('load-more');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                this.loadMore();
            });
        }
        
        // URL parameters
        this.handleURLParams();
    }
    
    handleURLParams() {
        const urlParams = new URLSearchParams(window.location.search);
        const filter = urlParams.get('filter');
        
        if (filter) {
            this.currentFilter = filter;
            const filterBtn = document.querySelector(`.filter-btn[data-filter="${filter}"]`);
            if (filterBtn) {
                document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                filterBtn.classList.add('active');
            }
        }
    }
    
    applyFilters() {
        // Filter items
        this.filteredItems = this.allItems.filter(item => {
            if (this.currentFilter === 'all') return true;
            return item.category === this.currentFilter;
        });
        
        // Sort items
        this.sortItems();
        
        // Update results count
        this.updateResultsCount();
        
        // Render items
        this.renderItems();
    }
    
    sortItems() {
        switch (this.currentSort) {
            case 'price-low':
                this.filteredItems.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                this.filteredItems.sort((a, b) => b.price - a.price);
                break;
            case 'size':
                this.filteredItems.sort((a, b) => {
                    const sizeA = parseInt(a.area);
                    const sizeB = parseInt(b.area);
                    return sizeB - sizeA;
                });
                break;
            case 'newest':
            default:
                this.filteredItems.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;
        }
    }
    
    updateResultsCount() {
        const resultsCount = document.getElementById('results-count');
        if (resultsCount) {
            resultsCount.textContent = this.filteredItems.length;
        }
    }
    
    renderItems() {
        if (!this.container) return;
        
        const startIndex = (this.currentPage - 1) * this.options.itemsPerPage;
        const endIndex = startIndex + this.options.itemsPerPage;
        const itemsToShow = this.filteredItems.slice(0, endIndex);
        
        this.container.innerHTML = '';
        
        itemsToShow.forEach(item => {
            const itemElement = this.createItemElement(item);
            this.container.appendChild(itemElement);
        });
        
        // Show/hide load more button
        this.updateLoadMoreButton();
        
        // Add animation to new items
        this.animateNewItems();
    }
    
    createItemElement(item) {
        const div = document.createElement('div');
        div.className = 'design-card stagger-item';
        div.innerHTML = `
            <div class="design-image">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="design-overlay">
                    <h3 class="design-title">${item.title}</h3>
                </div>
            </div>
            <div class="design-content">
                <div class="design-meta">
                    <span class="design-price">${item.priceDisplay}</span>
                    <span class="design-id">${item.id}</span>
                </div>
                <div class="design-features">
                    <div class="feature">
                        <i class="fas fa-bed"></i>
                        <span>${item.bedrooms} BR</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-bath"></i>
                        <span>${item.bathrooms} Bath</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-layer-group"></i>
                        <span>${item.floors} Floors</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-ruler-combined"></i>
                        <span>${item.area}</span>
                    </div>
                </div>
                <div class="design-actions">
                    <a href="design-detail.html?id=${item.id}" class="btn btn-primary">View Details</a>
                    <a href="https://wa.me/254706720933?text=${encodeURIComponent(`Hi Villapoint — I'm interested in ${item.title} (${item.id}). My name: [Name], Contact: [Phone]`)}" 
                       class="btn btn-outline" target="_blank">
                        <i class="fab fa-whatsapp"></i>
                    </a>
                </div>
            </div>
        `;
        return div;
    }
    
    loadMore() {
        this.currentPage++;
        this.renderItems();
    }
    
    updateLoadMoreButton() {
        const loadMoreBtn = document.getElementById('load-more');
        if (loadMoreBtn) {
            const totalItems = this.filteredItems.length;
            const displayedItems = this.currentPage * this.options.itemsPerPage;
            
            if (displayedItems >= totalItems) {
                loadMoreBtn.style.display = 'none';
            } else {
                loadMoreBtn.style.display = 'block';
            }
        }
    }
    
    animateNewItems() {
        const items = this.container.querySelectorAll('.stagger-item');
        items.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('animated');
            }, index * 100);
        });
    }
}

// Property Filter System
class PropertyFilterSystem extends FilterSystem {
    createItemElement(item) {
        const div = document.createElement('div');
        div.className = 'property-card stagger-item';
        div.innerHTML = `
            <div class="property-image">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="property-badge">${item.type}</div>
                <div class="property-overlay">
                    <h3 class="property-title">${item.title}</h3>
                </div>
            </div>
            <div class="property-content">
                <h3 class="property-title">${item.title}</h3>
                <p class="property-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${item.location}
                </p>
                <div class="property-features">
                    <div class="feature">
                        <i class="fas fa-bed"></i>
                        <span>${item.bedrooms} BR</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-bath"></i>
                        <span>${item.bathrooms} Bath</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-ruler-combined"></i>
                        <span>${item.area}</span>
                    </div>
                </div>
                <div class="property-meta">
                    <span class="property-price">${item.priceDisplay}</span>
                    <span class="property-status ${item.status}">${item.status}</span>
                </div>
                <div class="property-actions">
                    <a href="property-detail.html?id=${item.id}" class="btn btn-primary">View Details</a>
                    <a href="https://wa.me/254706720933?text=${encodeURIComponent(`Hi Villapoint — I'm interested in ${item.title} (${item.id}). My name: [Name], Contact: [Phone]`)}" 
                       class="btn btn-outline" target="_blank">
                        <i class="fab fa-whatsapp"></i>
                    </a>
                </div>
            </div>
        `;
        return div;
    }
}

// Initialize filter systems when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Designs page
    if (document.getElementById('designs-grid')) {
        new FilterSystem('designs-grid', {
            itemsPerPage: 8
        });
    }
    
    // Properties page
    if (document.getElementById('properties-grid')) {
        // Load sample property data
        const propertyFilter = new PropertyFilterSystem('properties-grid', {
            itemsPerPage: 9
        });
        
        // Override sample data for properties
        propertyFilter.allItems = [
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
                status: 'for-sale',
                date: '2023-10-15'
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
                status: 'for-sale',
                date: '2023-09-20'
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
                status: 'for-lease',
                date: '2023-11-05'
            }
        ];
        propertyFilter.applyFilters();
    }
});

// Export for use in other modules
window.FilterSystem = FilterSystem;
window.PropertyFilterSystem = PropertyFilterSystem;