// Courses Page Specific JavaScript
import { debounce } from './script.js';

// Sample course data
const coursesData = [
    {
        id: 1,
        name: "Complete Web Development Bootcamp",
        instructor: "John Smith",
        price: 89.99,
        rating: 4.8,
        category: "web",
        image: "images/web-development.jpg",
        students: 1240,
        duration: "25 hours"
    },
    // Add more courses...
];

function initCoursesPage() {
    loadCourses();
    setupFilterButtons();
    setupSearchFunctionality();
    setupSorting();
}

function loadCourses(courses = coursesData) {
    const coursesGrid = document.getElementById('courses-grid');
    if (!coursesGrid) return;

    coursesGrid.innerHTML = '';
    
    if (courses.length === 0) {
        coursesGrid.innerHTML = `
            <div class="no-courses">
                <i class="fas fa-search"></i>
                <h3>No courses found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    courses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
        <div class="course-image">
            <img src="${course.image}" alt="${course.name}" 
                 onerror="this.src='https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'">
        </div>
        <div class="course-info">
            <h3 class="course-title">${course.name}</h3>
            <p class="course-instructor">By ${course.instructor}</p>
            <div class="course-meta">
                <div class="course-rating">
                    <i class="fas fa-star"></i> ${course.rating}
                </div>
                <div class="course-price">$${course.price.toFixed(2)}</div>
            </div>
            <a href="course-single.html?id=${course.id}" class="btn btn-secondary">View Course</a>
        </div>
    `;
    return card;
}

function setupFilterButtons() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Filter courses
            const category = btn.getAttribute('data-category');
            filterCourses(category);
        });
    });
}

function filterCourses(category) {
    if (category === 'all') {
        loadCourses(coursesData);
    } else {
        const filteredCourses = coursesData.filter(course => course.category === category);
        loadCourses(filteredCourses);
    }
}

function setupSearchFunctionality() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    if (searchInput && searchBtn) {
        // Search on button click
        searchBtn.addEventListener('click', () => {
            performSearch(searchInput.value);
        });
        
        // Search on enter key
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(searchInput.value);
            }
        });
        
        // Real-time search with debounce
        searchInput.addEventListener('input', debounce(() => {
            performSearch(searchInput.value);
        }, 300));
    }
}

function performSearch(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (searchTerm === '') {
        loadCourses(coursesData);
        return;
    }
    
    const filteredCourses = coursesData.filter(course => 
        course.name.toLowerCase().includes(searchTerm) ||
        course.instructor.toLowerCase().includes(searchTerm) ||
        course.category.toLowerCase().includes(searchTerm)
    );
    
    loadCourses(filteredCourses);
}

function setupSorting() {
    // Add sorting functionality here
}

// Initialize courses page
document.addEventListener('DOMContentLoaded', initCoursesPage);