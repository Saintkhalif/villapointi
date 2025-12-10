// Counter animation functionality

class Counter {
    constructor(element, options = {}) {
        this.element = element;
        this.target = parseInt(element.dataset.count || element.textContent);
        this.duration = options.duration || 2000;
        this.delay = options.delay || 0;
        this.formatter = options.formatter || (value => value);
        
        this.startValue = 0;
        this.startTime = null;
        this.animated = false;
        
        this.init();
    }
    
    init() {
        // Set initial value
        this.element.textContent = this.formatter(0);
        
        // Create intersection observer to trigger animation when visible
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.animated) {
                        setTimeout(() => {
                            this.animate();
                        }, this.delay);
                        this.animated = true;
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(this.element);
        } else {
            // Fallback for browsers without IntersectionObserver
            setTimeout(() => {
                this.animate();
            }, this.delay);
        }
    }
    
    animate() {
        this.startTime = performance.now();
        this.startValue = parseInt(this.element.textContent.replace(/,/g, ''));
        
        const animateFrame = (currentTime) => {
            const elapsed = currentTime - this.startTime;
            const progress = Math.min(elapsed / this.duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            
            const currentValue = Math.floor(this.startValue + (this.target - this.startValue) * easeOutQuart);
            this.element.textContent = this.formatter(currentValue);
            
            if (progress < 1) {
                requestAnimationFrame(animateFrame);
            } else {
                this.element.textContent = this.formatter(this.target);
            }
        };
        
        requestAnimationFrame(animateFrame);
    }
}

// Initialize counters when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const counterElements = document.querySelectorAll('.stat-number');
    
    counterElements.forEach(element => {
        const target = parseInt(element.dataset.count);
        let formatter;
        
        // Custom formatter for different counter types
        if (target >= 1000) {
            formatter = value => {
                if (value >= 1000000) {
                    return (value / 1000000).toFixed(1) + 'M+';
                } else if (value >= 1000) {
                    return (value / 1000).toFixed(1) + 'K+';
                }
                return value.toLocaleString();
            };
        } else {
            formatter = value => value.toLocaleString();
        }
        
        new Counter(element, {
            duration: 2000,
            delay: 500,
            formatter: formatter
        });
    });
});

// Export Counter class for use in other modules
window.Counter = Counter;