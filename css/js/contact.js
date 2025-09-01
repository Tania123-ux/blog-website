// contact.js - Contact Page Functionality

// Initialize the contact page
function initContactPage() {
    setupContactForm();
    setupFormValidation();
    setupMapIntegration();
    setupContactInfo();
    setupFAQSection();
}

// Setup contact form functionality
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                // Show loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                simulateFormSubmission()
                    .then(() => {
                        showSuccessMessage('Message sent successfully! We will get back to you soon.');
                        contactForm.reset();
                    })
                    .catch(error => {
                        showErrorMessage('Sorry, there was an error sending your message. Please try again.');
                    })
                    .finally(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    });
            }
        });
    }
}

// Validate contact form
function validateContactForm() {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    let isValid = true;
    
    // Clear previous errors
    clearErrors();
    
    // Validate name
    if (!nameInput.value.trim()) {
        showError(nameInput, 'Please enter your name');
        isValid = false;
    }
    
    // Validate email
    if (!emailInput.value.trim()) {
        showError(emailInput, 'Please enter your email address');
        isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
        showError(emailInput, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate subject
    if (!subjectInput.value.trim()) {
        showError(subjectInput, 'Please enter a subject');
        isValid = false;
    }
    
    // Validate message
    if (!messageInput.value.trim()) {
        showError(messageInput, 'Please enter your message');
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'Message should be at least 10 characters long');
        isValid = false;
    }
    
    return isValid;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show error message
function showError(input, message) {
    const formGroup = input.closest('.form-group');
    let errorElement = formGroup.querySelector('.error-message');
    
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.style.color = 'var(--error-color)';
        errorElement.style.fontSize = '0.8rem';
        errorElement.style.marginTop = '0.5rem';
        formGroup.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    input.style.borderColor = 'var(--error-color)';
}

// Clear all errors
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => error.remove());
    
    const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
    inputs.forEach(input => {
        input.style.borderColor = '';
    });
}

// Show success message
function showSuccessMessage(message) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message-global');
    existingMessages.forEach(msg => msg.remove());
    
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = message;
    successMessage.style.cssText = `
        background-color: var(--success-color);
        color: white;
        padding: 1rem;
        border-radius: 4px;
        margin: 1rem 0;
        text-align: center;
    `;
    
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.parentNode.insertBefore(successMessage, contactForm);
    }
}

// Show error message
function showErrorMessage(message) {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message-global';
    errorMessage.textContent = message;
    errorMessage.style.cssText = `
        background-color: var(--error-color);
        color: white;
        padding: 1rem;
        border-radius: 4px;
        margin: 1rem 0;
        text-align: center;
    `;
    
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.parentNode.insertBefore(errorMessage, contactForm);
    }
}

// Simulate form submission
function simulateFormSubmission() {
    return new Promise((resolve, reject) => {
        // Simulate network delay
        setTimeout(() => {
            // 90% chance of success for demonstration
            if (Math.random() > 0.1) {
                resolve();
            } else {
                reject(new Error('Network error'));
            }
        }, 2000);
    });
}

// Setup map integration
function setupMapIntegration() {
    // You can integrate Google Maps or other map services here
    console.log('Map would be initialized here');
}

// Setup contact info
function setupContactInfo() {
    // Add any additional contact info functionality
}

// Setup FAQ section
function setupFAQSection() {
    // You can add FAQ toggle functionality if you have an FAQ section
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initContactPage();
    console.log('Contact Page JavaScript loaded');
});