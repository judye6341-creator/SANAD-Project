// ========================================
// DOM Elements
// ========================================
const tabBtns = document.querySelectorAll('.tab-btn');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const loginSubmit = document.getElementById('login');
const registerSubmit = document.getElementById('register');
const toast = document.getElementById('toast');

// Password toggle buttons
const togglePasswordBtns = document.querySelectorAll('.toggle-password');

// ========================================
// Helper Functions
// ========================================

// Show toast notification
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast-notification ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate password strength
function isStrongPassword(password) {
    return password.length >= 6;
}

// Save user to localStorage
function saveUser(userData) {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if email already exists
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
        return { success: false, message: 'Email already registered!' };
    }
    
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));
    return { success: true, message: 'Account created successfully!' };
}

// Validate login
function validateLogin(email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Store current user session
        localStorage.setItem('currentUser', JSON.stringify({
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone
        }));
        return { success: true, message: 'Login successful!' };
    }
    return { success: false, message: 'Invalid email or password!' };
}

// Show field error
function showFieldError(input, message) {
    const formGroup = input.closest('.form-group');
    let errorDiv = formGroup.querySelector('.error-message');
    
    input.classList.add('error');
    
    if (!errorDiv) {
        errorDiv = document.createElement('span');
        errorDiv.className = 'error-message';
        formGroup.appendChild(errorDiv);
    }
    
    errorDiv.textContent = message;
}

// Clear field error
function clearFieldError(input) {
    input.classList.remove('error');
    const formGroup = input.closest('.form-group');
    const errorDiv = formGroup.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// Clear all errors in form
function clearAllErrors(form) {
    const errorInputs = form.querySelectorAll('.form-control.error');
    errorInputs.forEach(input => clearFieldError(input));
}

// ========================================
// Tab Switching
// ========================================
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        
        // Update active tab button
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Show corresponding form
        if (tab === 'login') {
            loginForm.classList.add('active');
            registerForm.classList.remove('active');
        } else {
            registerForm.classList.add('active');
            loginForm.classList.remove('active');
        }
        
        // Clear all errors and inputs when switching tabs
        clearAllErrors(loginForm);
        clearAllErrors(registerForm);
    });
});

// ========================================
// Password Toggle
// ========================================
togglePasswordBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetId = btn.dataset.target;
        const passwordInput = document.getElementById(targetId);
        
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
        } else {
            passwordInput.type = 'password';
            btn.innerHTML = '<i class="fas fa-eye"></i>';
        }
    });
});

// ========================================
// Login Form Handler
// ========================================
loginSubmit.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    let isValid = true;
    clearAllErrors(loginSubmit);
    
    // Validate email
    if (!email) {
        showFieldError(document.getElementById('login-email'), 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFieldError(document.getElementById('login-email'), 'Please enter a valid email');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showFieldError(document.getElementById('login-password'), 'Password is required');
        isValid = false;
    }
    
    if (isValid) {
        const result = validateLogin(email, password);
        
        if (result.success) {
            // Handle remember me
            if (rememberMe) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }
            
            showToast(result.message, 'success');
            
            // Redirect to dashboard after 1 second
            setTimeout(() => {
                window.location.href = 'dashboard.html'; // Change to your dashboard page
            }, 1000);
        } else {
            showToast(result.message, 'error');
        }
    }
});

// ========================================
// Register Form Handler
// ========================================
registerSubmit.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const firstName = document.getElementById('first-name').value.trim();
    const lastName = document.getElementById('last-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const termsAccepted = document.getElementById('terms').checked;
    
    let isValid = true;
    clearAllErrors(registerSubmit);
    
    // Validate first name
    if (!firstName) {
        showFieldError(document.getElementById('first-name'), 'First name is required');
        isValid = false;
    } else if (firstName.length < 2) {
        showFieldError(document.getElementById('first-name'), 'First name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate last name
    if (!lastName) {
        showFieldError(document.getElementById('last-name'), 'Last name is required');
        isValid = false;
    } else if (lastName.length < 2) {
        showFieldError(document.getElementById('last-name'), 'Last name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        showFieldError(document.getElementById('register-email'), 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFieldError(document.getElementById('register-email'), 'Please enter a valid email');
        isValid = false;
    }
    
    // Validate phone
    if (!phone) {
        showFieldError(document.getElementById('phone'), 'Phone number is required');
        isValid = false;
    } else if (phone.length < 10) {
        showFieldError(document.getElementById('phone'), 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showFieldError(document.getElementById('register-password'), 'Password is required');
        isValid = false;
    } else if (!isStrongPassword(password)) {
        showFieldError(document.getElementById('register-password'), 'Password must be at least 6 characters');
        isValid = false;
    }
    
    // Validate confirm password
    if (!confirmPassword) {
        showFieldError(document.getElementById('confirm-password'), 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showFieldError(document.getElementById('confirm-password'), 'Passwords do not match');
        isValid = false;
    }
    
    // Validate terms
    if (!termsAccepted) {
        showToast('Please accept the Terms of Service and Privacy Policy', 'error');
        isValid = false;
    }
    
    if (isValid) {
        const userData = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            phone: phone,
            password: password,
            createdAt: new Date().toISOString()
        };
        
        const result = saveUser(userData);
        
        if (result.success) {
            showToast(result.message, 'success');
            
            // Clear form
            registerSubmit.reset();
            
            // Switch to login tab after 1 second
            setTimeout(() => {
                // Switch to login tab
                document.querySelector('.tab-btn[data-tab="login"]').click();
                showToast('Please login with your new account', 'success');
            }, 1000);
        } else {
            showToast(result.message, 'error');
        }
    }
});

// ========================================
// Auto-fill remembered email
// ========================================
const rememberedEmail = localStorage.getItem('rememberedEmail');
if (rememberedEmail) {
    document.getElementById('login-email').value = rememberedEmail;
    document.getElementById('remember-me').checked = true;
}

// ========================================
// Remove error on input
// ========================================
document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', () => {
        clearFieldError(input);
    });
});

// ========================================
// Demo Credentials Helper
// ========================================
console.log('Demo Credentials:');
console.log('Email: demo@medical.com');
console.log('Password: demo123');

// Auto-fill demo credentials (optional)
document.getElementById('login-email').value = 'demo@medical.com';
document.getElementById('login-password').value = 'demo123';

// ========================================
// Forgot Password Handler
// ========================================
const forgotLinks = document.querySelectorAll('.forgot-link');
forgotLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Please contact your system administrator to reset your password', 'info');
    });
});

// ========================================
// Enter key navigation
// ========================================
document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const form = input.closest('form');
            if (form) {
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn) {
                    submitBtn.click();
                }
            }
        }
    });
});
