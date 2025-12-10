// Global error handling and fallbacks
class ErrorHandler {
    constructor() {
        this.init();
    }

    init() {
        this.setupGlobalErrorHandling();
        this.setupNetworkErrorHandling();
        this.setupFallbacks();
    }

    setupGlobalErrorHandling() {
        window.addEventListener('error', (event) => {
            this.handleError('Global Error', event.error);
        });

        window.addEventListener('unhandledrejection', (event) => {
            this.handleError('Unhandled Promise Rejection', event.reason);
        });
    }

    setupNetworkErrorHandling() {
        // Monitor fetch requests
        const originalFetch = window.fetch;
        window.fetch = async (...args) => {
            try {
                const response = await originalFetch(...args);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response;
            } catch (error) {
                this.handleError('Network Request Failed', error);
                throw error;
            }
        };
    }

    setupFallbacks() {
        // Image fallbacks
        document.addEventListener('error', (event) => {
            if (event.target.tagName === 'IMG') {
                this.handleImageError(event.target);
            }
        }, true);

        // CSS fallback
        this.checkCSSLoaded();
    }

    handleImageError(img) {
        // Set placeholder image
        img.src = '/assets/images/placeholder.jpg';
        img.alt = 'Image not available';
        
        console.warn('Image failed to load:', img.src);
    }

    checkCSSLoaded() {
        // Check if critical CSS loaded
        setTimeout(() => {
            const stylesLoaded = document.styleSheets.length > 0;
            if (!stylesLoaded) {
                this.loadCriticalCSSFallback();
            }
        }, 1000);
    }

    loadCriticalCSSFallback() {
        const fallbackCSS = `
            body { font-family: Arial, sans-serif; margin: 0; padding: 0; }
            .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
            img { max-width: 100%; height: auto; }
            a { color: #16142D; text-decoration: none; }
            .btn { display: inline-block; padding: 12px 24px; background: #16142D; color: white; border-radius: 4px; }
        `;
        
        const style = document.createElement('style');
        style.textContent = fallbackCSS;
        document.head.appendChild(style);
    }

    handleError(type, error) {
        console.error(`${type}:`, error);
        
        // Don't show error messages in production
        if (window.location.hostname !== 'localhost') {
            return;
        }

        // Show user-friendly error message for critical errors
        if (this.isCriticalError(error)) {
            this.showErrorMessage('Something went wrong. Please refresh the page.');
        }
    }

    isCriticalError(error) {
        const criticalErrors = [
            'SyntaxError',
            'ReferenceError',
            'TypeError'
        ];
        
        return criticalErrors.some(criticalError => 
            error?.name?.includes(criticalError)
        );
    }

    showErrorMessage(message) {
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #e74c3c;
            color: white;
            padding: 16px;
            border-radius: 4px;
            z-index: 10000;
            max-width: 300px;
        `;
        errorDiv.textContent = message;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            document.body.removeChild(errorDiv);
        }, 5000);
    }
}

// Initialize error handling
new ErrorHandler();