// ==========================================
// MindCare - Common App Functions
// ==========================================

// Initialize common functionality
document.addEventListener('DOMContentLoaded', function() {
    setupSidebar();
    checkAuth();
    loadDarkMode();
});

// Check authentication for protected pages
function checkAuth() {
    const currentPage = window.location.pathname.split('/').pop();
    const protectedPages = ['chat.html', 'dashboard.html', 'resources.html', 'about.html'];
    
    if (protectedPages.includes(currentPage)) {
        const userStr = localStorage.getItem('mindcare_currentUser');
        if (!userStr) {
            window.location.href = 'index.html';
            return;
        }

        // Update user info in sidebar
        const currentUser = JSON.parse(userStr);
        const userName = document.getElementById('userName');
        const userEmail = document.getElementById('userEmail');
        
        if (userName) userName.textContent = currentUser.name;
        if (userEmail) userEmail.textContent = currentUser.email;
    }
}

// Setup sidebar functionality
function setupSidebar() {
    const menuToggle = document.getElementById('menuToggle');
    const closeSidebar = document.getElementById('closeSidebar');
    const sidebar = document.getElementById('sidebar');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.add('active');
        });
    }

    if (closeSidebar) {
        closeSidebar.addEventListener('click', () => {
            sidebar.classList.remove('active');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (sidebar && sidebar.classList.contains('active')) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

// Toggle dark mode
function toggleDarkMode() {
    const body = document.body;
    const isDarkMode = body.classList.toggle('dark-mode');
    
    // Save preference
    const currentUser = JSON.parse(localStorage.getItem('mindcare_currentUser') || '{}');
    if (currentUser.email) {
        const userKey = `mindcare_data_${currentUser.email}`;
        const userData = JSON.parse(localStorage.getItem(userKey) || '{}');
        
        if (!userData.preferences) {
            userData.preferences = {};
        }
        userData.preferences.darkMode = isDarkMode;
        
        localStorage.setItem(userKey, JSON.stringify(userData));
    }

    // Update button text
    const darkModeButtons = document.querySelectorAll('.btn-secondary');
    darkModeButtons.forEach(btn => {
        if (btn.textContent.includes('Dark Mode') || btn.textContent.includes('Light Mode')) {
            btn.innerHTML = isDarkMode 
                ? '<i class="fas fa-sun"></i> Light Mode'
                : '<i class="fas fa-moon"></i> Dark Mode';
        }
    });

    showNotification(isDarkMode ? 'Dark mode enabled 🌙' : 'Light mode enabled ☀️', 'success');
}

// Load dark mode preference
function loadDarkMode() {
    const currentUser = JSON.parse(localStorage.getItem('mindcare_currentUser') || '{}');
    if (currentUser.email) {
        const userKey = `mindcare_data_${currentUser.email}`;
        const userData = JSON.parse(localStorage.getItem(userKey) || '{}');
        
        if (userData.preferences && userData.preferences.darkMode) {
            document.body.classList.add('dark-mode');
            
            // Update button text
            const darkModeButtons = document.querySelectorAll('.btn-secondary');
            darkModeButtons.forEach(btn => {
                if (btn.textContent.includes('Dark Mode')) {
                    btn.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
                }
            });
        }
    }
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('mindcare_currentUser');
        localStorage.removeItem('mindcare_rememberMe');
        
        showNotification('Logged out successfully. Take care! 💙', 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };

    notification.innerHTML = `
        <i class="fas fa-${icons[type] || 'info-circle'}"></i>
        <span>${message}</span>
    `;

    // Styles
    const colors = {
        success: '#43E97B',
        error: '#FF6B6B',
        warning: '#FFB84D',
        info: '#7CB9E8'
    };

    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        background: colors[type] || colors.info,
        color: 'white',
        boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
        zIndex: '10000',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        animation: 'slideInRight 0.3s ease',
        fontFamily: 'Poppins, sans-serif',
        fontSize: '0.95rem',
        maxWidth: '400px'
    });

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes if not already added
if (!document.querySelector('#notification-animations')) {
    const style = document.createElement('style');
    style.id = 'notification-animations';
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Utility: Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
        return 'Today';
    } else if (diffDays === 1) {
        return 'Yesterday';
    } else if (diffDays < 7) {
        return `${diffDays} days ago`;
    } else {
        return date.toLocaleDateString();
    }
}

// Utility: Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

// Handle responsive behavior
window.addEventListener('resize', () => {
    const sidebar = document.getElementById('sidebar');
    if (window.innerWidth > 968 && sidebar) {
        sidebar.classList.remove('active');
    }
});
