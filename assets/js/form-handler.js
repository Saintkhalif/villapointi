// Form submission handler for production
class FormHandler {
    constructor() {
        this.endpoint = '/api/contact'; // Your backend endpoint
    }

    async submitForm(formData) {
        try {
            const response = await fetch(this.endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            return await response.json();
        } catch (error) {
            console.error('Form submission error:', error);
            throw error;
        }
    }

    // Handle different form types
    async handleContactForm(data) {
        return await this.submitForm({
            type: 'contact',
            ...data
        });
    }

    async handleQuoteForm(data) {
        return await this.submitForm({
            type: 'quote',
            ...data
        });
    }

    async handleConsultationForm(data) {
        return await this.submitForm({
            type: 'consultation',
            ...data
        });
    }
}

// Initialize form handler
window.FormHandler = new FormHandler();