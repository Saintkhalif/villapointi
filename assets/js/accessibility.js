// Accessibility enhancements
class AccessibilityManager {
    constructor() {
        this.init();
    }

    init() {
        this.addSkipLink();
        this.enhanceKeyboardNavigation();
        this.manageFocus();
        this.enhanceForms();
        this.addAriaLabels();
    }

    // Add skip to content link
    addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.className = 'skip-link';
        skipLink.textContent = 'Skip to main content';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: #000;
            color: white;
            padding: 8px;
            z-index: 10000;
            text-decoration: none;
        `;
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });

        document.body.insertBefore(skipLink, document.body.firstChild);
    }

    // Enhance keyboard navigation
    enhanceKeyboardNavigation() {
        // Trap focus in modals
        this.trapFocusInModals();
        
        // Add keyboard shortcuts
        this.addKeyboardShortcuts();
    }

    trapFocusInModals() {
        const modals = document.querySelectorAll('.modal, .search-modal, .quote-modal');
        
        modals.forEach(modal => {
            modal.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    this.handleTabInModal(e, modal);
                }
            });
        });
    }

    handleTabInModal(e, modal) {
        const focusableElements = modal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }

    addKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl + / to focus search
            if (e.ctrlKey && e.key === '/') {
                e.preventDefault();
                const searchBtn = document.getElementById('search-btn');
                if (searchBtn) searchBtn.focus();
            }
            
            // Escape to close modals
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });
    }

    closeAllModals() {
        document.querySelectorAll('.modal, .search-modal, .quote-modal').forEach(modal => {
            modal.style.display = 'none';
        });
    }

    // Manage focus for better UX
    manageFocus() {
        // Focus management for dynamic content
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === 1) { // Element node
                        this.enhanceNewContent(node);
                    }
                });
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    enhanceNewContent(element) {
        // Add ARIA labels to new content
        const images = element.querySelectorAll ? element.querySelectorAll('img') : [];
        images.forEach(img => {
            if (!img.getAttribute('alt')) {
                img.setAttribute('alt', 'Villapoint International Group');
            }
        });

        // Enhance new interactive elements
        const buttons = element.querySelectorAll ? element.querySelectorAll('button') : [];
        buttons.forEach(button => {
            if (!button.getAttribute('aria-label') && !button.textContent.trim()) {
                const label = button.querySelector('i')?.className.match(/fa-(.+)/)?.[1] || 'button';
                button.setAttribute('aria-label', label);
            }
        });
    }

    // Enhance form accessibility
    enhanceForms() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            // Add ARIA labels to form fields
            const inputs = form.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                if (!input.id) {
                    input.id = `input-${Math.random().toString(36).substr(2, 9)}`;
                }
                
                const label = form.querySelector(`label[for="${input.id}"]`);
                if (label && !input.getAttribute('aria-label')) {
                    input.setAttribute('aria-label', label.textContent);
                }
            });

            // Live regions for form validation
            this.addLiveRegions(form);
        });
    }

    addLiveRegions(form) {
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        form.appendChild(liveRegion);
    }

    // Add ARIA labels where needed
    addAriaLabels() {
        // Navigation
        const nav = document.querySelector('nav');
        if (nav) nav.setAttribute('aria-label', 'Main navigation');

        // Search button
        const searchBtn = document.getElementById('search-btn');
        if (searchBtn) searchBtn.setAttribute('aria-label', 'Search');

        // Carousels
        const carousels = document.querySelectorAll('.carousel');
        carousels.forEach((carousel, index) => {
            carousel.setAttribute('aria-label', `Image carousel ${index + 1}`);
            
            const slides = carousel.querySelectorAll('.slide');
            slides.forEach((slide, slideIndex) => {
                slide.setAttribute('aria-label', `Slide ${slideIndex + 1} of ${slides.length}`);
            });
        });
    }
}

// Initialize accessibility features
document.addEventListener('DOMContentLoaded', function() {
    new AccessibilityManager();
});