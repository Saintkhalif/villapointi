// Contact form functionality

document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
    initWhatsAppButtons();
    initMap();
});

// Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm(this)) {
                // Simulate form submission
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // In production, this would be an actual AJAX request
                setTimeout(() => {
                    showFormMessage('Thank you for your message! We will get back to you soon.', 'success');
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }
}

// Validate Contact Form
function validateContactForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Validate Individual Field
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Clear previous error
    field.classList.remove('error');
    
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    // Show error if validation failed
    if (!isValid) {
        field.classList.add('error');
        const errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        errorElement.textContent = errorMessage;
        errorElement.style.cssText = 'color: #e74c3c; font-size: 0.875rem; margin-top: 0.25rem; display: block;';
        field.parentNode.appendChild(errorElement);
    }
    
    return isValid;
}

// Show Form Message
function showFormMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.form-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageElement = document.createElement('div');
    messageElement.className = `form-message ${type}`;
    messageElement.textContent = message;
    messageElement.style.cssText = `
        padding: 1rem;
        margin: 1rem 0;
        border-radius: 8px;
        text-align: center;
        font-weight: 500;
        background-color: ${type === 'success' ? '#d4edda' : '#f8d7da'};
        color: ${type === 'success' ? '#155724' : '#721c24'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'};
    `;
    
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.insertBefore(messageElement, contactForm.firstChild);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            messageElement.remove();
        }, 5000);
    }
}

// WhatsApp Buttons
function initWhatsAppButtons() {
    // Update all WhatsApp links with proper messaging
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"]');
    
    whatsappLinks.forEach(link => {
        const currentHref = link.getAttribute('href');
        if (currentHref.includes('wa.me') || currentHref.includes('whatsapp.com')) {
            // Ensure the link has the proper phone number and message
            if (!currentHref.includes('254706720933')) {
                const service = link.dataset.service || '';
                const projectId = link.dataset.projectId || '';
                const message = VillapointUtils.generateWhatsAppMessage(service, projectId);
                const newHref = `https://wa.me/254706720933?text=${message}`;
                link.setAttribute('href', newHref);
            }
        }
        
        // Add click tracking
        link.addEventListener('click', function() {
            // Track WhatsApp clicks (implement your analytics here)
            console.log('WhatsApp link clicked:', this.href);
        });
    });
}

// Map Initialization
function initMap() {
    const mapContainer = document.getElementById('map-container');
    
    if (mapContainer) {
        // In production, this would initialize Google Maps or similar service
        // For now, we'll create a placeholder with a static image
        
        mapContainer.innerHTML = `
            <div class="map-placeholder">
                <div class="map-overlay">
                    <h3>Our Location</h3>
                    <p>Nairobi, Kenya</p>
                    <a href="https://maps.google.com/?q=Nairobi,Kenya" target="_blank" class="btn btn-primary">
                        <i class="fas fa-map-marker-alt"></i> Open in Google Maps
                    </a>
                </div>
                <img src="https://maps.googleapis.com/maps/api/staticmap?center=Nairobi,Kenya&zoom=13&size=600x400&maptype=roadmap&markers=color:red%7Clabel:V%7CNairobi,Kenya&key=YOUR_API_KEY" 
                     alt="Villapoint International Group Location" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
        `;
        
        // Add styles for map placeholder
        const style = document.createElement('style');
        style.textContent = `
            .map-placeholder {
                position: relative;
                height: 400px;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }
            
            .map-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, rgba(22, 20, 45, 0.8) 0%, rgba(22, 20, 45, 0.6) 100%);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                color: white;
                text-align: center;
                z-index: 2;
            }
            
            .map-overlay h3 {
                color: white;
                margin-bottom: 0.5rem;
            }
            
            .map-overlay p {
                color: rgba(255, 255, 255, 0.9);
                margin-bottom: 1.5rem;
            }
        `;
        document.head.appendChild(style);
    }
}

// Service Selection for Contact Form
function updateServiceSelection(service) {
    const serviceSelect = document.getElementById('service-interest');
    if (serviceSelect) {
        serviceSelect.value = service;
    }
    
    // Update WhatsApp links on the page
    const whatsappLinks = document.querySelectorAll('.whatsapp-contact');
    whatsappLinks.forEach(link => {
        const message = VillapointUtils.generateWhatsAppMessage(service);
        link.href = `https://wa.me/254706720933?text=${message}`;
    });
}

// Export functions for use in other modules
window.ContactUtils = {
    validateContactForm,
    validateField,
    showFormMessage,
    updateServiceSelection
};
// Add these functions to the existing contact.js file

// Initialize contact page specific functionality
function initContactPage() {
    initContactForm();
    initWhatsAppButtons();
    initMap();
    initFAQ();
}

// Enhanced contact form validation
function validateContactForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    // Clear previous errors
    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    form.querySelectorAll('.error-message').forEach(el => el.remove());
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Enhanced field validation
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    // Show error if validation failed
    if (!isValid) {
        field.classList.add('error');
        const errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        errorElement.textContent = errorMessage;
        errorElement.style.cssText = 'color: #e74c3c; font-size: 0.875rem; margin-top: 0.25rem; display: block;';
        field.parentNode.appendChild(errorElement);
        
        // Add focus to first invalid field
        if (isValid === false) {
            field.focus();
        }
    }
    
    return isValid;
}

// Enhanced map initialization
function initMap() {
    const mapContainer = document.getElementById('map-container');
    
    if (mapContainer) {
        // Create a more professional map placeholder
        mapContainer.innerHTML = `
            <div class="map-placeholder">
                <div class="map-overlay">
                    <div class="map-info">
                        <h3><i class="fas fa-map-marker-alt"></i> Our Location</h3>
                        <p>Nairobi, Kenya</p>
                        <div class="map-actions">
                            <a href="https://maps.google.com/?q=Nairobi,Kenya" class="btn btn-primary" target="_blank">
                                <i class="fas fa-directions"></i> Get Directions
                            </a>
                            <a href="tel:+254721401127" class="btn btn-outline">
                                <i class="fas fa-phone"></i> Call for Directions
                            </a>
                        </div>
                    </div>
                </div>
                <div class="map-image">
                    <!-- In production, replace with actual Google Maps embed -->
                    <div class="map-fallback">
                        <i class="fas fa-map"></i>
                        <p>Interactive Map</p>
                        <small>Google Maps integration</small>
                    </div>
                </div>
            </div>
        `;
        
        // Add enhanced map styles
        const style = document.createElement('style');
        style.textContent = `
            .map-placeholder {
                position: relative;
                height: 400px;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            }
            
            .map-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, rgba(22, 20, 45, 0.9) 0%, rgba(22, 20, 45, 0.7) 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2;
            }
            
            .map-info {
                text-align: center;
                color: white;
                padding: 2rem;
            }
            
            .map-info h3 {
                color: white;
                margin-bottom: 0.5rem;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
            }
            
            .map-info p {
                color: rgba(255, 255, 255, 0.9);
                margin-bottom: 1.5rem;
            }
            
            .map-actions {
                display: flex;
                gap: 1rem;
                justify-content: center;
                flex-wrap: wrap;
            }
            
            .map-image {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(45deg, var(--light-bg) 0%, var(--white) 100%);
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .map-fallback {
                text-align: center;
                color: var(--text-light);
            }
            
            .map-fallback i {
                font-size: 3rem;
                color: var(--accent-color);
                margin-bottom: 1rem;
            }
            
            .map-fallback p {
                font-size: 1.125rem;
                margin-bottom: 0.5rem;
                color: var(--text-dark);
            }
            
            .map-fallback small {
                font-size: 0.875rem;
                color: var(--text-light);
            }
            
            @media (max-width: 768px) {
                .map-actions {
                    flex-direction: column;
                    align-items: center;
                }
                
                .map-actions .btn {
                    width: 200px;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize FAQ functionality for contact page
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
            
            // Track FAQ interaction
            VillapointAnalytics.trackEvent('faq_interaction', {
                question: question.querySelector('h3').textContent,
                action: item.classList.contains('active') ? 'open' : 'close'
            });
        });
    });
    
    // Open first FAQ item by default
    if (faqItems.length > 0) {
        faqItems[0].classList.add('active');
    }
}

// Enhanced WhatsApp message generation
function generateWhatsAppMessage(service = '', projectId = '', context = 'general') {
    const baseMessage = "Hi Villapoint — I'm interested in";
    let message = baseMessage;
    
    if (service) {
        message += ` ${service}`;
    } else {
        message += " your services";
    }
    
    if (projectId) {
        message += ` (Project: ${projectId})`;
    }
    
    // Add context information
    if (context === 'contact') {
        message += ". I found you through your website contact page.";
    } else if (context === 'design') {
        message += " architectural design services.";
    } else if (context === 'real-estate') {
        message += " real estate services.";
    } else if (context === 'project-management') {
        message += " project management services.";
    }
    
    message += " My name: [Name], Contact: [Phone], Email: [Email]";
    
    return encodeURIComponent(message);
}

// Update contact page initialization
document.addEventListener('DOMContentLoaded', function() {
    initContactPage();
});

// Export enhanced functions
window.ContactUtils = {
    validateContactForm,
    validateField,
    showFormMessage,
    updateServiceSelection,
    initContactPage,
    initFAQ,
    generateWhatsAppMessage
};