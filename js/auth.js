// ==========================================
// MindCare - Authentication System
// ==========================================

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initAuthPage();
});

// Initialize authentication page
function initAuthPage() {
    // Check if user is already logged in
    const currentUser = localStorage.getItem('mindcare_currentUser');
    if (currentUser) {
        window.location.href = 'chat.html';
        return;
    }

    // Setup tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Setup form switching links
    const switchLinks = document.querySelectorAll('.switch-form');
    switchLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab(link.dataset.target);
        });
    });

    // Setup form submissions
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);

    // Setup Enter key for message input
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.target.form.dispatchEvent(new Event('submit'));
            }
        });
    });
}

// Switch between login and signup tabs
function switchTab(tab) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tab) {
            btn.classList.add('active');
        }
    });

    // Update forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    document.getElementById(`${tab}-form`).classList.add('active');
}

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.toggle-password');
    const icon = button.querySelector('i');

    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Handle login
function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;

    // Validate inputs
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('mindcare_users') || '[]');
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Login successful
        const userData = {
            email: user.email,
            name: user.name,
            loginTime: new Date().toISOString()
        };

        localStorage.setItem('mindcare_currentUser', JSON.stringify(userData));
        
        if (rememberMe) {
            localStorage.setItem('mindcare_rememberMe', 'true');
        }

        showNotification('Login successful! Welcome back 💙', 'success');
        
        // Redirect to chat page
        setTimeout(() => {
            window.location.href = 'chat.html';
        }, 1000);
    } else {
        showNotification('Invalid email or password', 'error');
    }
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();

    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    const acceptTerms = document.getElementById('accept-terms').checked;

    // Validate inputs
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }

    if (!acceptTerms) {
        showNotification('Please accept the terms and privacy policy', 'error');
        return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('mindcare_users') || '[]');

    // Check if email already exists
    if (users.some(u => u.email === email)) {
        showNotification('Email already registered. Please login instead.', 'error');
        return;
    }

    // Create new user
    const newUser = {
        id: generateId(),
        name: name,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('mindcare_users', JSON.stringify(users));

    // Auto login after signup
    const userData = {
        email: newUser.email,
        name: newUser.name,
        loginTime: new Date().toISOString()
    };

    localStorage.setItem('mindcare_currentUser', JSON.stringify(userData));

    // Initialize user data
    initializeUserData(newUser.email);

    showNotification('Account created successfully! Welcome to MindCare 💙', 'success');

    // Redirect to chat page
    setTimeout(() => {
        window.location.href = 'chat.html';
    }, 1000);
}

// Initialize user data structures
function initializeUserData(userEmail) {
    const userKey = `mindcare_data_${userEmail}`;
    
    const initialData = {
        moods: [],
        conversations: [],
        streak: 0,
        lastCheckin: null,
        preferences: {
            darkMode: false,
            notifications: true
        }
    };

    localStorage.setItem(userKey, JSON.stringify(initialData));
}

// Generate unique ID
function generateId() {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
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
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        background: type === 'success' ? '#43E97B' : type === 'error' ? '#FF6B6B' : '#7CB9E8',
        color: 'white',
        boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
        zIndex: '10000',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        animation: 'slideInRight 0.3s ease',
        fontFamily: 'Poppins, sans-serif',
        fontSize: '0.95rem'
    });

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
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
