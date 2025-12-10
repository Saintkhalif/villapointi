// Performance optimization utilities
class PerformanceOptimizer {
    constructor() {
        this.observedImages = new Set();
    }

    // Lazy load images with Intersection Observer
    initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        this.loadImage(img);
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        } else {
            // Fallback for older browsers
            this.loadImagesImmediately();
        }
    }

    loadImage(img) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        img.onload = () => img.classList.add('loaded');
    }

    loadImagesImmediately() {
        document.querySelectorAll('img[data-src]').forEach(img => {
            this.loadImage(img);
        });
    }

    // Preload critical resources
    preloadCriticalResources() {
        const criticalResources = [
            '/assets/css/style.css',
            '/assets/fonts/',
            '/assets/images/logo.png'
        ];

        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource;
            link.as = resource.includes('.css') ? 'style' : 'image';
            document.head.appendChild(link);
        });
    }

    // Defer non-critical CSS
    loadNonCriticalCSS() {
        const nonCriticalCSS = [
            '/assets/css/animations.css'
        ];

        nonCriticalCSS.forEach(cssFile => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = cssFile;
            link.media = 'print';
            link.onload = () => link.media = 'all';
            document.head.appendChild(link);
        });
    }

    // Optimize Web Vitals
    monitorWebVitals() {
        if ('web-vitals' in window) {
            webVitals.getCLS(console.log);
            webVitals.getFID(console.log);
            webVitals.getFCP(console.log);
            webVitals.getLCP(console.log);
            webVitals.getTTFB(console.log);
        }
    }
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', function() {
    const optimizer = new PerformanceOptimizer();
    optimizer.initLazyLoading();
    optimizer.preloadCriticalResources();
    optimizer.loadNonCriticalCSS();
});