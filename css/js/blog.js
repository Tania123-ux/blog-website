// blog.js - Blog Page Functionality

// Initialize the blog page
function initBlogPage() {
    loadBlogPosts();
    setupSearchFunctionality();
    setupCategoryFilter();
    setupPagination();
    setupNewsletterSubscription();
    setupSocialSharing();
}

// Load blog posts
function loadBlogPosts() {
    // Simulated blog data - in real app, fetch from API
    const blogPosts = [
        {
            id: 1,
            title: '10 Tips for Learning to Code Effectively',
            excerpt: 'Discover the best strategies for learning programming effectively and efficiently. These tips will help you become a better coder in no time.',
            image: 'images/blog1.jpg',
            date: 'June 15, 2023',
            author: 'Admin',
            category: 'Learning',
            readTime: '5 min read'
        },
        {
            id: 2,
            title: 'The Future of Online Education',
            excerpt: 'Exploring how technology is shaping the future of learning and education. What to expect in the coming years.',
            image: 'images/blog2.jpg',
            date: 'June 10, 2023',
            author: 'Instructor',
            category: 'Technology',
            readTime: '7 min read'
        },
        {
            id: 3,
            title: 'How I Landed My Dream Job with Online Courses',
            excerpt: 'A success story of how online learning transformed a career path. From beginner to professional in 6 months.',
            image: 'images/blog3.jpg',
            date: 'June 5, 2023',
            author: 'Student',
            category: 'Success Stories',
            readTime: '8 min read'
        }
    ];
    
    renderBlogPosts(blogPosts);
}

// Render blog posts to the page
function renderBlogPosts(posts) {
    const blogGrid = document.querySelector('.blog-grid');
    
    if (blogGrid) {
        blogGrid.innerHTML = '';
        
        posts.forEach(post => {
            const postElement = document.createElement('article');
            postElement.className = 'blog-card';
            postElement.innerHTML = `
                <div class="blog-image">
                    <img src="${post.image}" alt="${post.title}" 
                         onerror="this.src='https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'">
                </div>
                <div class="blog-info">
                    <div class="blog-meta">
                        <span class="blog-date">${post.date}</span>
                        <span class="blog-author">By ${post.author}</span>
                        <span class="blog-category">${post.category}</span>
                    </div>
                    <h3>${post.title}</h3>
                    <p>${post.excerpt}</p>
                    <div class="blog-footer">
                        <span class="read-time">${post.readTime}</span>
                        <a href="blog-single.html?id=${post.id}" class="btn btn-secondary">Read More</a>
                    </div>
                </div>
            `;
            
            blogGrid.appendChild(postElement);
        });
    }
}

// Setup search functionality
function setupSearchFunctionality() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search blog posts...';
    searchInput.className = 'blog-search';
    searchInput.style.cssText = `
        padding: 0.75rem 1rem;
        border: 2px solid var(--border-color);
        border-radius: 25px;
        width: 100%;
        max-width: 400px;
        margin: 0 auto 2rem;
        display: block;
    `;
    
    const blogHeader = document.querySelector('.blog-subtitle');
    if (blogHeader) {
        blogHeader.parentNode.insertBefore(searchInput, blogHeader.nextSibling);
    }
    
    // Add search functionality
    searchInput.addEventListener('input', debounce(function(e) {
        const searchTerm = e.target.value.toLowerCase();
        filterBlogPosts(searchTerm);
    }, 300));
}

// Filter blog posts based on search term
function filterBlogPosts(searchTerm) {
    // In a real application, you would filter based on actual data
    console.log('Filtering posts with term: ${searchTerm}');
    // This would typically involve an API call or filtering client-side data
}

// Setup category filter
function setupCategoryFilter() {
    const categories = ['All', 'Learning', 'Technology', 'Success Stories', 'Tips'];
    const filterContainer = document.createElement('div');
    filterContainer.className = 'blog-categories';
    filterContainer.style.cssText = `
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 2rem;
    `;
    
    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'filter-btn';
        button.textContent = category;
        button.addEventListener('click', () => filterByCategory(category));
        filterContainer.appendChild(button);
    });
    
    const blogGrid = document.querySelector('.blog-grid');
    if (blogGrid) {
        blogGrid.parentNode.insertBefore(filterContainer, blogGrid);
    }
}

// Filter by category
function filterByCategory(category) {
    console.log('Filtering by category: ${category}');
    // This would filter the blog posts by the selected category
}

// Setup pagination
function setupPagination() {
    const pagination = document.querySelector('.pagination');
    
    if (pagination) {
        const nextBtn = pagination.querySelector('.btn:not(.btn-secondary)');
        const prevBtn = pagination.querySelector('.btn-secondary');
        
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            loadNextPage();
        });
        
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            loadPrevPage();
        });
    }
}

// Load next page
function loadNextPage() {
    console.log('Loading next page...');
    // Implement pagination logic
}

// Load previous page
function loadPrevPage() {
    console.log('Loading previous page...');
    // Implement pagination logic
}

// Setup newsletter subscription
function setupNewsletterSubscription() {
    // Add newsletter subscription form functionality
}

// Setup social sharing
function setupSocialSharing() {
    // Add social sharing buttons functionality
}

// Debounce function for search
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

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initBlogPage();
    console.log('Blog Page JavaScript loaded');
});