// profile.js - Profile Page Functionality

// Initialize the profile page
function initProfilePage() {
    setupProfileTabs();
    setupProfileForm();
    setupImageUpload();
    loadUserData();
    setupPasswordToggle();
    setupSocialLinks();
}

// Setup profile tabs functionality
function setupProfileTabs() {
    const tabButtons = document.querySelectorAll('.profile-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(${tabId}-tab).classList.add('active');
        });
    });
}

// Setup profile form functionality
function setupProfileForm() {
    const profileForm = document.querySelector('.profile-form');
    
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (validateProfileForm()) {
                // Show loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Saving...';
                submitBtn.disabled = true;
                
                // Simulate save process
                setTimeout(() => {
                    alert('Profile updated successfully!');
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            }
        });
    }
}

// Validate profile form
function validateProfileForm() {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    let isValid = true;
    
    // Simple validation
    if (!nameInput.value.trim()) {
        showError(nameInput, 'Name is required');
        isValid = false;
    }
    
    if (!emailInput.value.trim()) {
        showError(emailInput, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
        showError(emailInput, 'Please enter a valid email address');
        isValid = false;
    }
    
    return isValid;
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show error message
function showError(input, message) {
    // Remove existing error
    const existingError = input.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error
    const error = document.createElement('div');
    error.className = 'error-message';
    error.style.color = 'var(--error-color)';
    error.style.fontSize = '0.8rem';
    error.style.marginTop = '0.5rem';
    error.textContent = message;
    
    input.parentNode.appendChild(error);
    input.style.borderColor = 'var(--error-color)';
}

// Setup image upload functionality
function setupImageUpload() {
    const profileImage = document.querySelector('.profile-image');
    const imageInput = document.createElement('input');
    imageInput.type = 'file';
    imageInput.accept = 'image/*';
    imageInput.style.display = 'none';
    
    document.body.appendChild(imageInput);
    
    profileImage.addEventListener('click', function() {
        imageInput.click();
    });
    
    imageInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                profileImage.src = e.target.result;
                // Here you would typically upload the image to your server
                alert('Profile picture updated!');
            };
            
            reader.readAsDataURL(this.files[0]);
        }
    });
}

// Load user data (simulated)
function loadUserData() {
    // Simulated user data - in real app, you would fetch this from an API
    const userData = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        bio: 'I am a web developer with 5 years of experience. Passionate about learning new technologies and sharing knowledge with others.',
        phone: '+1 (555) 123-4567',
        location: 'New York, USA'
    };
    
    // Populate form fields
    document.getElementById('name').value = userData.name;
    document.getElementById('email').value = userData.email;
    document.getElementById('bio').value = userData.bio;
}

// Setup password visibility toggle
function setupPasswordToggle() {
    // You can add this if you have password fields
}

// Setup social links functionality
function setupSocialLinks() {
    // You can add social media link management here
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initProfilePage();
    console.log('Profile Page JavaScript loaded');
});