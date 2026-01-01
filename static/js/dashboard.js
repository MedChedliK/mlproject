// ===== DASHBOARD JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    setupSidebarNavigation();
    setupRefreshButton();
    loadDashboardData();
});

// Setup sidebar navigation
function setupSidebarNavigation() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                sidebarLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                const section = document.querySelector(href);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    window.addEventListener('scroll', updateActiveSidebarLink);
}

function updateActiveSidebarLink() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link[href^="#"]');
    
    sidebarLinks.forEach(link => {
        const href = link.getAttribute('href');
        const section = document.querySelector(href);
        
        if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 200 && rect.bottom >= 200) {
                sidebarLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
}

// Setup refresh button
function setupRefreshButton() {
    const refreshBtn = document.querySelector('.btn-icon[title="Refresh"]');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            this.style.animation = 'spin 1s linear';
            loadDashboardData();
            setTimeout(() => {
                this.style.animation = '';
                if (typeof showNotification !== 'undefined') {
                    showNotification('Dashboard updated!', 'success', 2000);
                }
            }, 1000);
        });
    }
}

// Load dashboard data
function loadDashboardData() {
    animateCounters();
    animateProgressBars();
}

// Animate stat numbers
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        if (target && counter.textContent === '0') {
            const duration = 1500;
            const increment = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 16);
        }
    });
}

// Animate progress bars
function animateProgressBars() {
    const fills = document.querySelectorAll('.progress-fill');
    fills.forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => {
            fill.style.transition = 'width 1s ease';
            fill.style.width = width;
        }, 100);
    });
}
