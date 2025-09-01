// dashboard.js - Dashboard Page Functionality

// Initialize the dashboard page
function initDashboardPage() {
    setupDashboardTabs();
    loadDashboardData();
    setupChartVisualizations();
    setupRecentActivity();
    setupProgressTracking();
    setupNotifications();
}

// Setup dashboard tabs functionality
function setupDashboardTabs() {
    const tabLinks = document.querySelectorAll('.dashboard-nav a');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all links and contents
            tabLinks.forEach(link => link.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked link and corresponding content
            this.classList.add('active');
            document.getElementById('${tabId}-tab').classList.add('active');
        });
    });
}

// Load dashboard data
function loadDashboardData() {
    // Simulated data - in real app, fetch from API
    const dashboardData = {
        enrolledCourses: 5,
        hoursLearned: 12,
        certificates: 3,
        completionRate: 75,
        recentCourses: [
            { id: 1, name: 'Web Development Bootcamp', progress: 65 },
            { id: 2, name: 'Data Science Masterclass', progress: 40 },
            { id: 3, name: 'Digital Marketing Strategy', progress: 80 }
        ],
        recentActivity: [
            { type: 'completed', course: 'HTML Basics', time: '2 hours ago' },
            { type: 'started', course: 'CSS Advanced', time: '1 day ago' },
            { type: 'achievement', course: 'Completed Module', time: '2 days ago' }
        ]
    };
    
    // Update stats
    document.querySelector('[data-stat="courses"] .stat-number').textContent = dashboardData.enrolledCourses;
    document.querySelector('[data-stat="hours"] .stat-number').textContent = dashboardData.hoursLearned;
    document.querySelector('[data-stat="certificates"] .stat-number').textContent = dashboardData.certificates;
    document.querySelector('[data-stat="completion"] .stat-number').textContent = ${dashboardData.completionRate}%;
    
    // Load recent courses
    loadRecentCourses(dashboardData.recentCourses);
    
    // Load recent activity
    loadRecentActivity(dashboardData.recentActivity);
}

// Load recent courses
function loadRecentCourses(courses) {
    const coursesContainer = document.querySelector('.continue-learning');
    
    if (coursesContainer) {
        coursesContainer.innerHTML = '';
        
        courses.forEach(course => {
            const courseElement = document.createElement('div');
            courseElement.className = 'recent-course';
            courseElement.innerHTML = `
                <div class="course-progress">
                    <h4>${course.name}</h4>
                    <div class="progress-bar">
                        <div class="progress" style="width: ${course.progress}%"></div>
                    </div>
                    <span>${course.progress}% complete</span>
                </div>
                <button class="btn">Continue</button>
            `;
            
            coursesContainer.appendChild(courseElement);
        });
    }
}

// Load recent activity
function loadRecentActivity(activities) {
    const activityContainer = document.querySelector('.recent-activity');
    
    if (activityContainer) {
        activityContainer.innerHTML = '';
        
        activities.forEach(activity => {
            const activityElement = document.createElement('div');
            activityElement.className = 'activity-item';
            
            let icon = '';
            switch(activity.type) {
                case 'completed':
                    icon = 'fas fa-check-circle';
                    break;
                case 'started':
                    icon = 'fas fa-play-circle';
                    break;
                case 'achievement':
                    icon = 'fas fa-trophy';
                    break;
                default:
                    icon = 'fas fa-bell';
            }
            
            activityElement.innerHTML = `
                <i class="${icon}"></i>
                <div class="activity-content">
                    <p>${getActivityText(activity)}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            `;
            
            activityContainer.appendChild(activityElement);
        });
    }
}

// Get activity text
function getActivityText(activity) {
    switch(activity.type) {
        case 'completed':
            return Completed "${activity.course}";
        case 'started':
            return Started "${activity.course}";
        case 'achievement':
            return Earned achievement in "${activity.course}";
        default:
            return activity.course;
    }
}

// Setup chart visualizations
function setupChartVisualizations() {
    // You can integrate chart libraries like Chart.js here
    console.log('Charts would be initialized here');
}

// Setup progress tracking
function setupProgressTracking() {
    // Add progress tracking functionality
}

// Setup notifications
function setupNotifications() {
    // Add notification system
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initDashboardPage();
    console.log('Dashboard Page JavaScript loaded');
});