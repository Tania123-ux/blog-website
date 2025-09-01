// Main JavaScript File - Common functionality for all pages

// DOM Elements
const navMenu = document.getElementById('nav-menu');
const menuToggle = document.getElementById('menu-toggle');
const currentPage = window.location.pathname.split('/').pop();

// Initialize the application
function init() {
    // Menu toggle functionality
    setupMenuToggle();
    
    // Set active navigation link
    setActiveNavLink();
    
    // Initialize animations
    initAnimations();
    
    // Initialize all components
    initComponents();
    
    // Add event listeners
    setupEventListeners();
}

// Setup menu toggle functionality
function setupMenuToggle() {
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Toggle icon
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
    }
}

// Set active navigation link based on current page
function setActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        // Remove active class from all links
        link.classList.remove('active');
        
        // Get the page from href attribute
        const linkPage = link.getAttribute('href');
        
        // Check if this link corresponds to current page
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Initialize animations
function initAnimations() {
    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.feature-card, .course-card, .blog-card, .section-title');
    
    animateElements.forEach((element, index) => {
        // Add delay based on index for staggered animations
        element.style.animationDelay = '${index * 0.1}s';
    });
}

// Initialize all components
function initComponents() {
    // Initialize tooltips
    initTooltips();
    
    // Initialize form validation
    initFormValidation();
    
    // Initialize scroll effects
    initScrollEffects();
}

// Setup event listeners
function setupEventListeners() {
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu && navMenu.classList.contains('active') && 
            !e.target.closest('.nav-menu') && 
            !e.target.closest('.menu-toggle')) {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.querySelector('i').className = 'fas fa-bars';
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', handleResize);
    
    // Handle scroll events
    window.addEventListener('scroll', handleScroll);
}

// Initialize tooltips
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(e) {
    const tooltipText = this.getAttribute('data-tooltip');
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = tooltipText;
    
    document.body.appendChild(tooltip);
    
    const rect = this.getBoundingClientRect();
    tooltip.style.left ='${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px';
    tooltip.style.top = '${rect.top - tooltip.offsetHeight - 10}px';
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// Initialize form validation
function initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
    });
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'This field is required');
            isValid = false;
        } else {
            clearError(input);
        }
    });
    
    // Email validation
    const emailInput = form.querySelector('input[type="email"]');
    if (emailInput && emailInput.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }
    }
    
    if (isValid) {
        // Form is valid, you can submit it or show success message
        showSuccessMessage(form, 'Form submitted successfully!');
    }
}

function showError(input, message) {
    clearError(input);
    
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    error.style.color = 'var(--error-color)';
    error.style.fontSize = '0.8rem';
    error.style.marginTop = '0.5rem';
    
    input.parentNode.appendChild(error);
    input.style.borderColor = 'var(--error-color)';
}

function clearError(input) {
    const error = input.parentNode.querySelector('.error-message');
    if (error) {
        error.remove();
    }
    input.style.borderColor = '';
}

function showSuccessMessage(form, message) {
    // Remove existing success messages
    const existingMessages = form.querySelectorAll('.success-message');
    existingMessages.forEach(msg => msg.remove());
    
    const success = document.createElement('div');
    success.className = 'success-message';
    success.textContent = message;
    success.style.color = 'var(--success-color)';
    success.style.padding = '1rem';
    success.style.marginTop = '1rem';
    success.style.borderRadius = '4px';
    success.style.backgroundColor = 'rgba(40, 167, 69, 0.1)';
    success.style.textAlign = 'center';
    
    form.appendChild(success);
    
    // Scroll to success message
    success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Clear success message after 5 seconds
    setTimeout(() => {
        success.remove();
    }, 5000);
}

// Initialize scroll effects
function initScrollEffects() {
    // Add scroll event listener for parallax effects
    window.addEventListener('scroll', handleParallax);
}

function handleParallax() {
    const scrollPosition = window.scrollY;
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY ='${scrollPosition * 0.5}px';
    }
    
    // Fade in elements on scroll
    const fadeElements = document.querySelectorAll('.fade-in-on-scroll');
    fadeElements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.classList.add('fade-in');
        }
    });
}

// Handle window resize
function handleResize() {
    // Close menu on resize if it's open
    if (window.innerWidth > 768 && navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
        menuToggle.querySelector('i').className = 'fas fa-bars';
    }
}

// Handle scroll events
function handleScroll() {
    // Add/remove scroll class for styling
    if (window.scrollY > 100) {
        document.body.classList.add('scrolled');
    } else {
        document.body.classList.remove('scrolled');
    }
}

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Utility function for throttling
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        init,
        setupMenuToggle,
        setActiveNavLink,
        debounce,
        throttle
    };
}