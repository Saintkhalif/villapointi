// Analytics and tracking functionality

// Google Analytics (replace with your actual tracking ID)
const GA_TRACKING_ID = 'UA-XXXXX-Y';

// Initialize analytics
function initAnalytics() {
    // Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('config', GA_TRACKING_ID, {
            page_title: document.title,
            page_location: window.location.href
        });
    }
    
    // Track page views
    trackPageView();
    
    // Track user interactions
    trackUserInteractions();
}

// Track page views
function trackPageView() {
    const data = {
        url: window.location.href,
        title: document.title,
        timestamp: new Date().toISOString()
    };
    
    // Send to analytics service
    sendToAnalytics('page_view', data);
}

// Track user interactions
function trackUserInteractions() {
    // Track form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const formData = {
                form_id: this.id || 'unknown',
                form_action: this.action,
                form_method: this.method
            };
            sendToAnalytics('form_submit', formData);
        });
    });
    
    // Track WhatsApp clicks
    const whatsappLinks = document.querySelectorAll('a[href*="whatsapp"], a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function() {
            const linkData = {
                url: this.href,
                text: this.textContent.trim(),
                context: this.dataset.context || 'general'
            };
            sendToAnalytics('whatsapp_click', linkData);
        });
    });
    
    // Track phone clicks
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            const phoneData = {
                number: this.href.replace('tel:', ''),
                context: this.closest('.contact-info') ? 'contact_info' : 'general'
            };
            sendToAnalytics('phone_click', phoneData);
        });
    });
    
    // Track email clicks
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function() {
            const emailData = {
                email: this.href.replace('mailto:', ''),
                context: this.closest('.contact-info') ? 'contact_info' : 'general'
            };
            sendToAnalytics('email_click', emailData);
        });
    });
    
    // Track project views
    const projectLinks = document.querySelectorAll('a[href*="design-detail"], a[href*="project-detail"]');
    projectLinks.forEach(link => {
        link.addEventListener('click', function() {
            const projectId = this.href.match(/[?&]id=([^&]+)/)?.[1] || 'unknown';
            const projectData = {
                project_id: projectId,
                project_title: this.textContent.trim(),
                source: this.closest('.designs-carousel') ? 'carousel' : 'grid'
            };
            sendToAnalytics('project_view', projectData);
        });
    });
}

// Send data to analytics service
function sendToAnalytics(event, data) {
    // In production, this would send data to your analytics service
    console.log(`Analytics Event: ${event}`, data);
    
    // Example: Send to Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', event, data);
    }
    
    // You can also send to your own backend
    // fetch('/api/analytics', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({
    //         event,
    //         data,
    //         user_agent: navigator.userAgent,
    //         timestamp: new Date().toISOString()
    //     })
    // });
}

// Track user engagement
function trackEngagement() {
    let timeOnPage = 0;
    const startTime = Date.now();
    
    // Update time on page every 10 seconds
    setInterval(() => {
        timeOnPage = Math.floor((Date.now() - startTime) / 1000);
        
        // Send engagement data every 30 seconds
        if (timeOnPage % 30 === 0) {
            sendToAnalytics('engagement', {
                time_on_page: timeOnPage,
                scroll_depth: getScrollDepth(),
                active_elements: getActiveElements()
            });
        }
    }, 10000);
    
    // Track scroll depth
    let maxScrollDepth = 0;
    window.addEventListener('scroll', VillapointUtils.throttle(() => {
        const scrollDepth = getScrollDepth();
        if (scrollDepth > maxScrollDepth) {
            maxScrollDepth = scrollDepth;
            sendToAnalytics('scroll_depth', { depth: maxScrollDepth });
        }
    }, 1000));
}

// Calculate scroll depth as percentage
function getScrollDepth() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;
    const scrollable = scrollHeight - clientHeight;
    
    return scrollable > 0 ? Math.floor((scrollTop / scrollable) * 100) : 0;
}

// Get active elements (elements user has interacted with)
function getActiveElements() {
    const activeSelectors = [
        '.btn:active, .btn:focus',
        'input:focus, textarea:focus, select:focus',
        'a:focus, a:hover'
    ];
    
    return activeSelectors.map(selector => 
        document.querySelectorAll(selector).length
    ).reduce((a, b) => a + b, 0);
}

// Performance monitoring
function monitorPerformance() {
    // Track page load time
    window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        sendToAnalytics('page_load', { load_time: loadTime });
    });
    
    // Track largest contentful paint
    if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                sendToAnalytics('largest_contentful_paint', {
                    value: entry.startTime,
                    element: entry.element?.tagName || 'unknown'
                });
            }
        });
        
        observer.observe({ entryTypes: ['largest-contentful-paint'] });
    }
    
    // Track cumulative layout shift
    if ('PerformanceObserver' in window) {
        let clsValue = 0;
        let clsEntries = [];
        
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) {
                    clsEntries.push(entry);
                    clsValue += entry.value;
                }
            }
        });
        
        observer.observe({ entryTypes: ['layout-shift'] });
        
        // Report CLS on page hide
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') {
                sendToAnalytics('cumulative_layout_shift', { value: clsValue });
            }
        });
    }
}

// Error tracking
function trackErrors() {
    window.addEventListener('error', (event) => {
        sendToAnalytics('javascript_error', {
            message: event.message,
            filename: event.filename,
            lineno: event.lineno,
            colno: event.colno
        });
    });
    
    window.addEventListener('unhandledrejection', (event) => {
        sendToAnalytics('unhandled_promise_rejection', {
            reason: event.reason?.message || event.reason
        });
    });
}

// Initialize all analytics when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initAnalytics();
    trackEngagement();
    monitorPerformance();
    trackErrors();
});

// Export analytics functions
window.VillapointAnalytics = {
    trackEvent: sendToAnalytics,
    trackPageView,
    trackEngagement
};