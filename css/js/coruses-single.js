// course-single.js - Single Course Page Functionality

// Initialize the course single page
function initCourseSinglePage() {
    setupModuleAccordions();
    setupEnrollmentButtons();
    setupWishlistFunctionality();
    setupVideoPlayer();
    setupCourseProgress();
    setupReviewsSection();
}

// Setup module accordion functionality
function setupModuleAccordions() {
    const moduleItems = document.querySelectorAll('.module-item');
    
    moduleItems.forEach(item => {
        const title = item.querySelector('.module-title');
        
        title.addEventListener('click', () => {
            // Close all other modules
            moduleItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherContent = otherItem.querySelector('.module-content');
                    if (otherContent) {
                        otherContent.style.display = 'none';
                    }
                }
            });
            
            // Toggle current module
            item.classList.toggle('active');
            const content = item.querySelector('.module-content');
            
            if (content) {
                if (item.classList.contains('active')) {
                    content.style.display = 'block';
                    content.style.animation = 'fadeInUp 0.3s ease';
                } else {
                    content.style.display = 'none';
                }
            }
        });
    });
}

// Setup enrollment buttons
function setupEnrollmentButtons() {
    const enrollBtn = document.querySelector('.btn-block');
    
    if (enrollBtn) {
        enrollBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Show loading state
            const originalText = this.textContent;
            this.textContent = 'Processing...';
            this.disabled = true;
            
            // Simulate enrollment process
            setTimeout(() => {
                alert('Successfully enrolled in the course!');
                this.textContent = 'Enrolled';
                this.classList.remove('btn-primary');
                this.classList.add('btn-secondary');
            }, 1500);
        });
    }
}

// Setup wishlist functionality
function setupWishlistFunctionality() {
    const wishlistBtn = document.querySelector('.btn-secondary.btn-block');
    
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const isInWishlist = this.classList.contains('in-wishlist');
            
            if (isInWishlist) {
                this.textContent = 'Add to Wishlist';
                this.classList.remove('in-wishlist');
                alert('Removed from wishlist!');
            } else {
                this.textContent = 'Added to Wishlist ✓';
                this.classList.add('in-wishlist');
                alert('Added to wishlist!');
            }
        });
    }
}

// Setup video player functionality
function setupVideoPlayer() {
    const videoContainer = document.querySelector('.course-video');
    
    if (videoContainer) {
        // You can add video player initialization logic here
        // For example, with a video player library like Video.js
    }
}

// Setup course progress tracking
function setupCourseProgress() {
    const lessonItems = document.querySelectorAll('.lesson-item');
    
    lessonItems.forEach(lesson => {
        lesson.addEventListener('click', function() {
            this.classList.toggle('completed');
            
            if (this.classList.contains('completed')) {
                this.style.color = 'var(--success-color)';
                this.querySelector('i').className = 'fas fa-check-circle';
            } else {
                this.style.color = 'var(--light-text)';
                this.querySelector('i').className = 'fas fa-play-circle';
            }
            
            updateProgressBar();
        });
    });
}

// Update progress bar
function updateProgressBar() {
    const totalLessons = document.querySelectorAll('.lesson-item').length;
    const completedLessons = document.querySelectorAll('.lesson-item.completed').length;
    const progressPercentage = (completedLessons / totalLessons) * 100;
    
    // You can update a progress bar element if you have one
    console.log(Progress: ${progressPercentage}%);
}

// Setup reviews section
function setupReviewsSection() {
    // You can add review submission and display functionality here
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initCourseSinglePage();
    console.log('Course Single Page JavaScript loaded');
});