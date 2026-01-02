/**
 * EASE & BREATHE - CHAIR YOGA WEBSITE
 * Beautiful, Calming, Senior-Friendly JavaScript
 * Features: Full-page scroll snapping, animations, dark mode, accessibility
 */

// Global state
let isBreathingMode = false;
let isDarkMode = false;
let currentUser = null;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing website...');
    
    // Initialize authentication first
    initializeAuthentication();
    
    // Initialize dropdown menu first
    initializeDropdownMenu();
    
    // Then initialize other features
    initializeScrollReveal();
    initializeAnimations();
    initializeMobileMenu();
    initializeDarkMode();
    initializeAccessibility();
    initializeBreathingMode();
    initializeExerciseModals();
    startIdleAnimations();
    
    console.log('All features initialized!');
});

/**
 * ==============================================
 * AUTHENTICATION SYSTEM
 * ==============================================
 */

function initializeAuthentication() {
    console.log('Initializing authentication system...');
    
    // Check for existing user session
    checkUserSession();
    
    // Login/Signup button handlers
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    console.log('Found login button:', loginBtn);
    console.log('Found signup button:', signupBtn);
    console.log('Found logout button:', logoutBtn);
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            console.log('Login button clicked!');
            e.preventDefault();
            window.location.href = 'auth.html?mode=signin';
        });
    } else {
        console.error('Login button not found!');
    }
    
    if (signupBtn) {
        signupBtn.addEventListener('click', function(e) {
            console.log('Signup button clicked!');
            e.preventDefault();
            window.location.href = 'auth.html?mode=signup';
        });
    } else {
        console.error('Signup button not found!');
    }
    
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    
    // Modal handlers
    initializeModalHandlers();
    
    // Form handlers
    initializeFormHandlers();
    
    // Google OAuth (demo setup)
    initializeGoogleAuth();
    
    console.log('Authentication system initialized');
    
    // Add global test functions for debugging
    window.testLoginModal = function() {
        console.log('Testing login modal...');
        openLoginModal();
    };
    
    window.testSignupModal = function() {
        console.log('Testing signup modal...');
        openSignupModal();
    };
}

function checkUserSession() {
    // Check for stored user data (demo using localStorage)
    const userData = localStorage.getItem('chairYogaUser');
    if (userData) {
        try {
            currentUser = JSON.parse(userData);
            updateUIForLoggedInUser(currentUser);
        } catch (error) {
            console.error('Error parsing user data:', error);
            localStorage.removeItem('chairYogaUser');
        }
    }
}

function updateUIForLoggedInUser(user) {
    const authSection = document.getElementById('authSection');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    const userAvatar = document.getElementById('userAvatar');
    
    if (authSection) authSection.style.display = 'none';
    if (userMenu) userMenu.style.display = 'flex';
    if (userName) userName.textContent = user.name || user.email;
    
    // Set avatar
    if (userAvatar && user.picture) {
        userAvatar.innerHTML = `<img src="${user.picture}" alt="User Avatar" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
    } else if (userAvatar) {
        const initials = (user.name || user.email).split(' ').map(n => n[0]).join('').toUpperCase();
        userAvatar.innerHTML = `<span class="avatar-icon">${initials}</span>`;
    }
}

function updateUIForLoggedOutUser() {
    const authSection = document.getElementById('authSection');
    const userMenu = document.getElementById('userMenu');
    
    if (authSection) authSection.style.display = 'flex';
    if (userMenu) userMenu.style.display = 'none';
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('chairYogaUser');
    updateUIForLoggedOutUser();
    
    // Show success message
    showNotification('👋', 'Signed Out', 'See you soon! Take care of yourself.');
}

/**
 * ==============================================
 * MODAL MANAGEMENT
 * ==============================================
 */

function initializeModalHandlers() {
    // Login modal
    const loginModal = document.getElementById('loginModal');
    const loginClose = document.getElementById('loginClose');
    const loginOverlay = document.getElementById('loginOverlay');
    
    // Signup modal
    const signupModal = document.getElementById('signupModal');
    const signupClose = document.getElementById('signupClose');
    const signupOverlay = document.getElementById('signupOverlay');
    
    // Switch buttons
    const switchToSignup = document.getElementById('switchToSignup');
    const switchToLogin = document.getElementById('switchToLogin');
    
    // Close handlers
    if (loginClose) loginClose.addEventListener('click', closeLoginModal);
    if (loginOverlay) loginOverlay.addEventListener('click', closeLoginModal);
    if (signupClose) signupClose.addEventListener('click', closeSignupModal);
    if (signupOverlay) signupOverlay.addEventListener('click', closeSignupModal);
    
    // Switch handlers
    if (switchToSignup) switchToSignup.addEventListener('click', () => {
        closeLoginModal();
        openSignupModal();
    });
    if (switchToLogin) switchToLogin.addEventListener('click', () => {
        closeSignupModal();
        openLoginModal();
    });
    
    // Escape key handler
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLoginModal();
            closeSignupModal();
        }
    });
}

function openLoginModal() {
    console.log('Opening login modal...');
    const modal = document.getElementById('loginModal');
    console.log('Found modal element:', modal);
    
    if (modal) {
        console.log('Modal found, opening...');
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.classList.add('active');
            console.log('Modal should now be visible');
        }, 10);
        document.body.style.overflow = 'hidden';
    } else {
        console.error('Login modal not found in DOM!');
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    }
}

function openSignupModal() {
    console.log('Opening signup modal...');
    const modal = document.getElementById('signupModal');
    console.log('Found signup modal element:', modal);
    
    if (modal) {
        console.log('Signup modal found, opening...');
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.classList.add('active');
            console.log('Signup modal should now be visible');
        }, 10);
        document.body.style.overflow = 'hidden';
    } else {
        console.error('Signup modal not found in DOM!');
    }
}

function closeSignupModal() {
    const modal = document.getElementById('signupModal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    }
}

/**
 * ==============================================
 * FORM VALIDATION & HANDLING
 * ==============================================
 */

function initializeFormHandlers() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
    
    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignupSubmit);
        
        // Password strength checker
        const passwordInput = document.getElementById('signupPassword');
        if (passwordInput) {
            passwordInput.addEventListener('input', updatePasswordStrength);
        }
        
        // Confirm password validation
        const confirmPasswordInput = document.getElementById('confirmPassword');
        if (confirmPasswordInput) {
            confirmPasswordInput.addEventListener('input', validatePasswordMatch);
        }
    }
}

function handleLoginSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Demo login - in real app, this would call your backend
    simulateLogin(email, password, rememberMe);
}

function handleSignupSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    const newsletter = document.getElementById('newsletter').checked;
    
    // Validation
    if (password !== confirmPassword) {
        showNotification('❌', 'Error', 'Passwords do not match');
        return;
    }
    
    if (!agreeTerms) {
        showNotification('❌', 'Error', 'Please agree to the Terms of Service');
        return;
    }
    
    // Demo signup - in real app, this would call your backend
    simulateSignup(name, email, password, newsletter);
}

function simulateLogin(email, password, rememberMe) {
    // Show loading state
    const submitBtn = document.querySelector('#loginForm .auth-submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Signing in...';
    submitBtn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // Demo user data
        const user = {
            id: 'demo_' + Date.now(),
            name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
            email: email,
            picture: null,
            loginMethod: 'email'
        };
        
        // Store user data
        currentUser = user;
        if (rememberMe) {
            localStorage.setItem('chairYogaUser', JSON.stringify(user));
        }
        
        // Update UI
        updateUIForLoggedInUser(user);
        closeLoginModal();
        
        // Reset form
        document.getElementById('loginForm').reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showNotification('🎉', 'Welcome back!', `Great to see you again, ${user.name}!`);
        
    }, 1500);
}

function simulateSignup(name, email, password, newsletter) {
    // Show loading state
    const submitBtn = document.querySelector('#signupForm .auth-submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Creating account...';
    submitBtn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // Demo user data
        const user = {
            id: 'demo_' + Date.now(),
            name: name,
            email: email,
            picture: null,
            loginMethod: 'email',
            newsletter: newsletter
        };
        
        // Store user data
        currentUser = user;
        localStorage.setItem('chairYogaUser', JSON.stringify(user));
        
        // Update UI
        updateUIForLoggedInUser(user);
        closeSignupModal();
        
        // Reset form
        document.getElementById('signupForm').reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showNotification('🌟', 'Welcome to our community!', `Account created successfully for ${name}!`);
        
    }, 2000);
}

function updatePasswordStrength() {
    const password = document.getElementById('signupPassword').value;
    const strengthIndicator = document.getElementById('passwordStrength');
    
    if (!strengthIndicator) return;
    
    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength += 1;
    
    // Lowercase and uppercase
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 1;
    
    // Numbers
    if (/\d/.test(password)) strength += 1;
    
    // Special characters
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 1;
    
    // Update indicator
    strengthIndicator.className = 'password-strength';
    if (strength === 0) strengthIndicator.className += '';
    else if (strength === 1) strengthIndicator.className += ' weak';
    else if (strength === 2) strengthIndicator.className += ' fair';
    else if (strength === 3) strengthIndicator.className += ' good';
    else if (strength === 4) strengthIndicator.className += ' strong';
}

function validatePasswordMatch() {
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const confirmInput = document.getElementById('confirmPassword');
    
    if (confirmPassword && password !== confirmPassword) {
        confirmInput.style.borderColor = '#ef4444';
    } else if (confirmPassword) {
        confirmInput.style.borderColor = '#10b981';
    }
}

/**
 * ==============================================
 * GOOGLE OAUTH INTEGRATION (DEMO)
 * ==============================================
 */

function initializeGoogleAuth() {
    // Google Sign In buttons
    const googleSignIn = document.getElementById('googleSignIn');
    const googleSignUp = document.getElementById('googleSignUp');
    
    if (googleSignIn) {
        googleSignIn.addEventListener('click', handleGoogleSignIn);
    }
    
    if (googleSignUp) {
        googleSignUp.addEventListener('click', handleGoogleSignUp);
    }
    
    // Note: In a real application, you would load the Google OAuth library here
    // and initialize it with your client ID from Google Cloud Console
    console.log('Google Auth initialized (demo mode)');
}

function handleGoogleSignIn() {
    // Demo Google sign in
    simulateGoogleAuth('signin');
}

function handleGoogleSignUp() {
    // Demo Google sign up
    simulateGoogleAuth('signup');
}

function simulateGoogleAuth(type) {
    // Show loading state
    const btn = type === 'signin' ? document.getElementById('googleSignIn') : document.getElementById('googleSignUp');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<div style="width: 20px; height: 20px; border: 2px solid #ccc; border-top: 2px solid #4285f4; border-radius: 50%; animation: spin 1s linear infinite;"></div><span>Connecting...</span>';
    btn.disabled = true;
    
    // Add spin animation temporarily
    const style = document.createElement('style');
    style.textContent = '@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }';
    document.head.appendChild(style);
    
    // Simulate Google OAuth process
    setTimeout(() => {
        // Demo user data from Google
        const user = {
            id: 'google_' + Date.now(),
            name: 'Demo User',
            email: 'demo@gmail.com',
            picture: 'https://via.placeholder.com/40/4285f4/ffffff?text=DU',
            loginMethod: 'google'
        };
        
        // Store user data
        currentUser = user;
        localStorage.setItem('chairYogaUser', JSON.stringify(user));
        
        // Update UI
        updateUIForLoggedInUser(user);
        
        // Close modals
        closeLoginModal();
        closeSignupModal();
        
        // Reset button
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        document.head.removeChild(style);
        
        // Show success message
        const action = type === 'signin' ? 'signed in' : 'joined';
        showNotification('🎉', 'Success!', `You've ${action} with Google successfully!`);
        
    }, 2000);
}

/**
 * ==============================================
 * NOTIFICATION SYSTEM
 * ==============================================
 */

function showNotification(icon, title, message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'auth-notification';
    notification.innerHTML = `
        <div class="notification-icon">${icon}</div>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-radius: 1rem;
        padding: 1rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        z-index: 10000;
        border-left: 4px solid var(--sage-500);
        animation: slideInRight 0.3s ease;
        transform: translateX(100%);
    `;
    
    // Add animation styles
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        @keyframes slideInRight {
            to { transform: translateX(0); }
        }
        .notification-icon { font-size: 1.5rem; }
        .notification-title { font-weight: 600; color: var(--sage-700); margin-bottom: 0.25rem; }
        .notification-message { color: var(--gray-600); font-size: 0.9rem; }
        .notification-close { background: none; border: none; font-size: 1.5rem; color: var(--gray-400); cursor: pointer; margin-left: auto; }
        .notification-close:hover { color: var(--gray-600); }
    `;
    document.head.appendChild(animationStyle);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Close handler
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
            if (animationStyle.parentNode) {
                animationStyle.parentNode.removeChild(animationStyle);
            }
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            closeBtn.click();
        }
    }, 5000);
}

/**
 * ==============================================
 * PRODUCTION SETUP GUIDE
 * ==============================================
 */

/*
SETTING UP GOOGLE OAUTH FOR PRODUCTION:

1. Go to Google Cloud Console (console.cloud.google.com)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 Client ID credentials
5. Add your domain to authorized JavaScript origins
6. Add your redirect URIs
7. Get your Client ID
8. Replace the demo functions above with:

// Load Google OAuth library
function loadGoogleAPI() {
    const script = document.createElement('script');
    script.src = 'https://apis.google.com/js/gapi.js';
    script.onload = initGoogleAuth;
    document.head.appendChild(script);
}

// Initialize Google Auth
function initGoogleAuth() {
    gapi.load('auth2', function() {
        gapi.auth2.init({
            client_id: 'YOUR_GOOGLE_CLIENT_ID'
        });
    });
}

// Real Google Sign In
function handleGoogleSignIn() {
    const authInstance = gapi.auth2.getAuthInstance();
    authInstance.signIn().then(function(user) {
        const profile = user.getBasicProfile();
        const userData = {
            id: profile.getId(),
            name: profile.getName(),
            email: profile.getEmail(),
            picture: profile.getImageUrl()
        };
        // Send to your backend for verification
        authenticateWithBackend(userData);
    });
}

FOR BACKEND INTEGRATION:
- Use a secure backend (Node.js, Python, PHP, etc.)
- Implement proper session management
- Use HTTPS in production
- Validate Google tokens server-side
- Store user data securely in a database
- Implement proper password hashing for email signups
*/

/**
 * ==============================================
 * OPTIMIZED SCROLL REVEAL SYSTEM
 * ==============================================
 */

// Performance optimization: Use a single throttled scroll listener
let scrollTimeout;
let lastScrollTime = 0;

function initializeScrollReveal() {
    const sections = document.querySelectorAll('.section');
    const cards = document.querySelectorAll('.benefit-card, .exercise-card, .session-card, .wellness-card');
    
    // Create optimized intersection observer for sections
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                // Animate cards in this section with a slight delay
                requestAnimationFrame(() => {
                    animateCards(entry.target);
                });
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Create optimized intersection observer for cards
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => {
                    entry.target.classList.add('card-reveal');
                });
                // Stop observing this card once it's revealed
                cardObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    });
    
    // Observe all sections
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // Observe all cards
    cards.forEach(card => {
        cardObserver.observe(card);
    });
    
    // Throttled scroll listener for navigation updates only
    window.addEventListener('scroll', throttledNavigationUpdate, { passive: true });
    
    // Show first section immediately
    if (sections.length > 0) {
        sections[0].classList.add('reveal');
        requestAnimationFrame(() => {
            animateCards(sections[0]);
        });
    }
}

// Optimized scroll handler with throttling
function throttledNavigationUpdate() {
    const now = Date.now();
    if (now - lastScrollTime < 100) return; // Throttle to 10fps for nav updates
    
    lastScrollTime = now;
    
    if (scrollTimeout) {
        cancelAnimationFrame(scrollTimeout);
    }
    
    scrollTimeout = requestAnimationFrame(updateNavigationOnScroll);
}

function updateNavigationOnScroll() {
    const sections = document.querySelectorAll('.section');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    let currentSection = 0;
    
    // Use a more efficient loop
    for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollTop >= sectionTop - sectionHeight / 2) {
            currentSection = i;
        } else {
            break;
        }
    }
    
    // Update navigation active state efficiently
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link, index) => {
        if (index === currentSection) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * ==============================================
 * OPTIMIZED CARD ANIMATIONS
 * ==============================================
 */

function initializeAnimations() {
    // Single optimized intersection observer for all animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    };

    const animationObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => {
                    animateCards(entry.target);
                });
                // Stop observing once animated
                animationObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections for card animations
    document.querySelectorAll('.section').forEach(section => {
        animationObserver.observe(section);
    });
}

function animateCards(section) {
    const cards = section.querySelectorAll('.benefit-card, .exercise-card, .session-card, .wellness-card, .animated-card, .slide-card, .interactive-card');
    
    if (cards.length === 0) return;
    
    // Use a single requestAnimationFrame for all cards
    requestAnimationFrame(() => {
        cards.forEach((card, index) => {
            // Stagger with CSS delays instead of setTimeout for better performance
            card.style.transitionDelay = `${index * 50}ms`;
            card.classList.add('card-reveal');
            
            // Remove transition delay after animation completes
            setTimeout(() => {
                card.style.transitionDelay = '';
            }, 600 + (index * 50));
        });
    });
}

/**
 * ==============================================
 * MOBILE MENU & NAVIGATION
 * ==============================================
 */

function initializeMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    if (!mobileMenuBtn) return; // Exit if mobile menu button doesn't exist
    
    // For mobile devices, create a mobile overlay menu
    mobileMenuBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Check if we're on mobile (screen width less than 768px)
        if (window.innerWidth < 768) {
            createMobileOverlay();
        } else {
            // On larger screens, trigger the dropdown menu
            const mainMenuBtn = document.getElementById('mainMenuBtn');
            if (mainMenuBtn) {
                mainMenuBtn.click();
            }
        }
    });
}

function createMobileOverlay() {
    // Remove existing overlay if any
    const existingOverlay = document.querySelector('.mobile-menu-overlay');
    if (existingOverlay) {
        document.body.removeChild(existingOverlay);
        mobileOverlayOpen = false;
        return;
    }
    
    mobileOverlayOpen = true;
    
    // Add a history state for mobile back button handling
    if (window.history && window.history.pushState) {
        window.history.pushState({ mobileMenu: true }, '');
    }
    
    const overlay = document.createElement('div');
    overlay.className = 'mobile-menu-overlay';
    
    overlay.innerHTML = `
        <div class="mobile-menu-content">
            <div class="dropdown-content">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <h2 style="color: var(--sage-700); margin: 0; font-family: var(--font-secondary);">Menu</h2>
                    <button class="close-mobile-menu" style="background: none; border: none; font-size: 2rem; cursor: pointer; color: var(--gray-600);">&times;</button>
                </div>
                
                <!-- Main Navigation -->
                <div class="menu-section">
                    <div class="menu-section-header">
                        <span class="section-icon">🏠</span>
                        <span class="section-title">Navigate</span>
                    </div>
                    <div class="menu-items menu-grid">
                        <a href="index.html" class="menu-item">
                            <span class="item-icon">🏠</span>
                            <div class="item-content">
                                <span class="item-text">Home</span>
                                <span class="item-desc">Main page</span>
                            </div>
                        </a>
                        <a href="locations.html" class="menu-item">
                            <span class="item-icon">📍</span>
                            <div class="item-content">
                                <span class="item-text">Locations</span>
                                <span class="item-desc">Find centers</span>
                            </div>
                        </a>
                    </div>
                </div>

                <!-- Chair Yoga & Exercises -->
                <div class="menu-section">
                    <div class="menu-section-header">
                        <span class="section-icon">🪑</span>
                        <span class="section-title">Chair Yoga & Exercises</span>
                    </div>
                    <div class="menu-items menu-grid">
                        <a href="index.html#benefits" class="menu-item">
                            <span class="item-icon">✨</span>
                            <div class="item-content">
                                <span class="item-text">Benefits</span>
                                <span class="item-desc">Why chair yoga?</span>
                            </div>
                        </a>
                        <a href="index.html#exercises" class="menu-item">
                            <span class="item-icon">🧘‍♀️</span>
                            <div class="item-content">
                                <span class="item-text">All Exercises</span>
                                <span class="item-desc">Full library</span>
                            </div>
                        </a>
                        <a href="#" onclick="showExercises('energy')" class="menu-item">
                            <span class="item-icon">⚡</span>
                            <div class="item-content">
                                <span class="item-text">Energy Boost</span>
                                <span class="item-desc">Morning sessions</span>
                            </div>
                        </a>
                        <a href="#" onclick="showExercises('sleep')" class="menu-item">
                            <span class="item-icon">😴</span>
                            <div class="item-content">
                                <span class="item-text">Better Sleep</span>
                                <span class="item-desc">Evening routines</span>
                            </div>
                        </a>
                        <a href="#" onclick="showExercises('pain')" class="menu-item">
                            <span class="item-icon">🌿</span>
                            <div class="item-content">
                                <span class="item-text">Pain Relief</span>
                                <span class="item-desc">Gentle healing</span>
                            </div>
                        </a>
                        <a href="#" onclick="showExercises('flexibility')" class="menu-item">
                            <span class="item-icon">🤸</span>
                            <div class="item-content">
                                <span class="item-text">Flexibility</span>
                                <span class="item-desc">Stretch & flow</span>
                            </div>
                        </a>
                        <a href="#" onclick="showExercises('balance')" class="menu-item">
                            <span class="item-icon">🧘‍♂️</span>
                            <div class="item-content">
                                <span class="item-text">Balance & Stability</span>
                                <span class="item-desc">Posture & coordination</span>
                            </div>
                        </a>
                        <a href="#" onclick="showExercises('core')" class="menu-item">
                            <span class="item-icon">🔄</span>
                            <div class="item-content">
                                <span class="item-text">Core Strength</span>
                                <span class="item-desc">Abdominal & back</span>
                            </div>
                        </a>
                    </div>
                </div>

                <!-- Wellness & Mental Health -->
                <div class="menu-section">
                    <div class="menu-section-header">
                        <span class="section-icon">🧠</span>
                        <span class="section-title">Wellness & Mental Health</span>
                    </div>
                    <div class="menu-items menu-grid">
                        <a href="index.html#wellness" class="menu-item">
                            <span class="item-icon">🌱</span>
                            <div class="item-content">
                                <span class="item-text">Wellness Hub</span>
                                <span class="item-desc">Mind-body activities</span>
                            </div>
                        </a>
                        <a href="#" onclick="playGames()" class="menu-item">
                            <span class="item-icon">🎯</span>
                            <div class="item-content">
                                <span class="item-text">Memory Games</span>
                                <span class="item-desc">Brain training</span>
                            </div>
                        </a>
                        <a href="#" onclick="startBreathing()" class="menu-item">
                            <span class="item-icon">🫁</span>
                            <div class="item-content">
                                <span class="item-text">Breathing Exercises</span>
                                <span class="item-desc">Calm & focus</span>
                            </div>
                        </a>
                        <a href="#" onclick="startMeditation()" class="menu-item">
                            <span class="item-icon">🧘</span>
                            <div class="item-content">
                                <span class="item-text">Meditation</span>
                                <span class="item-desc">Mindfulness</span>
                            </div>
                        </a>
                    </div>
                </div>

                <!-- Community -->
                <div class="menu-section">
                    <div class="menu-section-header">
                        <span class="section-icon">👥</span>
                        <span class="section-title">Community</span>
                    </div>
                    <div class="menu-items menu-grid">
                        <a href="index.html#community" class="menu-item">
                            <span class="item-icon">🤝</span>
                            <div class="item-content">
                                <span class="item-text">Community</span>
                                <span class="item-desc">Connect & share</span>
                            </div>
                        </a>
                    </div>
                </div>

                <!-- Support & Resources -->
                <div class="menu-section">
                    <div class="menu-section-header">
                        <span class="section-icon">🆘</span>
                        <span class="section-title">Support & Resources</span>
                    </div>
                    <div class="menu-items menu-grid">
                        <a href="#" onclick="showHelp()" class="menu-item">
                            <span class="item-icon">❓</span>
                            <div class="item-content">
                                <span class="item-text">Help Center</span>
                                <span class="item-desc">FAQs & guides</span>
                            </div>
                        </a>
                        <a href="#" onclick="showAccessibility()" class="menu-item">
                            <span class="item-icon">♿</span>
                            <div class="item-content">
                                <span class="item-text">Accessibility</span>
                                <span class="item-desc">Features & settings</span>
                            </div>
                        </a>
                        <a href="#" onclick="showPrivacy()" class="menu-item">
                            <span class="item-icon">🔒</span>
                            <div class="item-content">
                                <span class="item-text">Privacy</span>
                                <span class="item-desc">Your data safety</span>
                            </div>
                        </a>
                    </div>
                </div>

                <!-- Quick Actions -->
                <div class="menu-section menu-actions">
                    <div class="menu-section-header">
                        <span class="section-icon">⚡</span>
                        <span class="section-title">Quick Actions</span>
                    </div>
                    <div class="action-buttons-grid">
                        <button class="menu-action-btn breath-action" onclick="startBreathingMode(); closeMobileOverlay();">
                            <span class="action-icon">🫁</span>
                            <div class="action-content">
                                <span class="action-text">Take a Breath</span>
                                <span class="action-desc">Instant calm</span>
                            </div>
                        </button>
                        <button class="menu-action-btn emergency-btn" onclick="emergencyContact(); closeMobileOverlay();">
                            <span class="action-icon">🚨</span>
                            <div class="action-content">
                                <span class="action-text">Emergency</span>
                                <span class="action-desc">Get help now</span>
                            </div>
                        </button>
                        <button class="menu-action-btn wellness-check" onclick="quickWellnessCheck(); closeMobileOverlay();">
                            <span class="action-icon">💚</span>
                            <div class="action-content">
                                <span class="action-text">Wellness Check</span>
                                <span class="action-desc">How are you?</span>
                            </div>
                        </button>
                    </div>
                </div>

                <!-- Menu Footer -->
                <div class="menu-footer">
                    <div class="footer-quote">
                        <span class="quote-text">"Every breath is a new beginning"</span>
                        <span class="quote-icon">🌸</span>
                    </div>
                    <div class="footer-contact">
                        <span class="contact-item">📧 hello@easeandbreathe.com</span>
                        <span class="contact-item">📞 1-800-BREATHE</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Animate in
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
    
    // Add event listeners
    const closeBtn = overlay.querySelector('.close-mobile-menu');
    closeBtn.addEventListener('click', closeMobileOverlay);
    
    // Close on overlay click (but not on content click)
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeMobileOverlay();
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            closeMobileOverlay();
            document.removeEventListener('keydown', escapeHandler);
        }
    });
    
    // Add click handlers to menu items to close overlay
    const menuItems = overlay.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            setTimeout(closeMobileOverlay, 200);
        });
    });
}

function closeMobileOverlay() {
    const overlay = document.querySelector('.mobile-menu-overlay');
    if (overlay) {
        overlay.classList.remove('active');
        setTimeout(() => {
            if (document.body.contains(overlay)) {
                document.body.removeChild(overlay);
            }
        }, 300);
    }
    mobileOverlayOpen = false;
}

// Update the dropdown menu function to handle responsive behavior
function initializeDropdownMenu() {
    const menuBtn = document.getElementById('mainMenuBtn');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const menuItems = document.querySelectorAll('.menu-item');
    
    // Debug logging
    console.log('Initializing dropdown menu...');
    console.log('Menu button:', menuBtn);
    console.log('Dropdown menu:', dropdownMenu);
    console.log('Menu items:', menuItems.length);
    
    if (!menuBtn || !dropdownMenu) {
        console.warn('Dropdown menu elements not found');
        return;
    }
    
    let isMenuOpen = false;
    
    // Toggle menu on button click
    menuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        e.preventDefault();
        console.log('Menu button clicked');
        
        // Only show dropdown on larger screens
        if (window.innerWidth >= 768) {
            toggleDropdownMenu();
        } else {
            // On mobile, create overlay instead
            createMobileOverlay();
        }
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (isMenuOpen && !dropdownMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            console.log('Clicking outside menu');
            closeDropdownMenu();
        }
    });
    
    // Close menu when pressing escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && isMenuOpen) {
            console.log('Escape key pressed');
            closeDropdownMenu();
        }
    });
    
    // Handle menu item clicks
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            console.log('Menu item clicked');
            // Add a small delay to show the click animation
            setTimeout(() => {
                closeDropdownMenu();
            }, 200);
        });
    });
    
    // Handle keyboard navigation
    menuBtn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            console.log('Keyboard toggle');
            
            if (window.innerWidth >= 768) {
                toggleDropdownMenu();
            } else {
                createMobileOverlay();
            }
        }
    });
    
    // Close menu on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth < 768 && isMenuOpen) {
            closeDropdownMenu();
        }
        
        // Close mobile overlay if switching to desktop
        if (window.innerWidth >= 768) {
            closeMobileOverlay();
        }
    });
    
    function toggleDropdownMenu() {
        console.log('Toggling menu, current state:', isMenuOpen);
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            openDropdownMenu();
        } else {
            closeDropdownMenu();
        }
    }
    
    function openDropdownMenu() {
        console.log('Opening dropdown menu');
        isMenuOpen = true;
        menuBtn.classList.add('active');
        dropdownMenu.classList.add('active');
        
        // Add staggered animation to menu items
        const menuItemsInDropdown = dropdownMenu.querySelectorAll('.menu-item');
        menuItemsInDropdown.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 50);
        });
        
        // Focus first menu item for accessibility
        const firstMenuItem = dropdownMenu.querySelector('.menu-item');
        if (firstMenuItem) {
            setTimeout(() => {
                firstMenuItem.focus();
            }, 300);
        }
    }
    
    function closeDropdownMenu() {
        console.log('Closing dropdown menu');
        isMenuOpen = false;
        menuBtn.classList.remove('active');
        dropdownMenu.classList.remove('active');
        
        // Reset menu items animation
        const menuItemsInDropdown = dropdownMenu.querySelectorAll('.menu-item');
        menuItemsInDropdown.forEach(item => {
            item.style.opacity = '';
            item.style.transform = '';
        });
        
        // Return focus to menu button
        menuBtn.blur(); // Remove focus instead of setting it to avoid conflicts
    }
    
    // Initialize menu items with hidden state
    const menuItemsInit = dropdownMenu.querySelectorAll('.menu-item');
    menuItemsInit.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-10px)';
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    });
    
    console.log('Dropdown menu initialized successfully');
} 

/**
 * ==============================================
 * ADDITIONAL MENU FUNCTIONS
 * ==============================================
 */

// Emergency Contact Function
function emergencyContact() {
    const emergencyModal = document.createElement('div');
    emergencyModal.className = 'emergency-modal';
    emergencyModal.innerHTML = `
        <div class="modal-content emergency-content">
            <div class="emergency-header">
                <h2>🚨 Emergency Resources</h2>
                <button class="close-modal" onclick="closeEmergencyModal()" aria-label="Close">&times;</button>
            </div>
            <div class="emergency-body">
                <div class="emergency-section">
                    <h3>🏥 Medical Emergency</h3>
                    <p><strong>Call 911</strong> immediately for life-threatening emergencies</p>
                </div>
                <div class="emergency-section">
                    <h3>🆘 Crisis Support</h3>
                    <p><strong>988 Suicide & Crisis Lifeline:</strong> 988</p>
                    <p><strong>Crisis Text Line:</strong> Text HOME to 741741</p>
                </div>
                <div class="emergency-section">
                    <h3>📞 Our Support Team</h3>
                    <p><strong>24/7 Wellness Helpline:</strong> 1-800-BREATHE</p>
                    <p><strong>Email:</strong> emergency@easeandbreathe.com</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(emergencyModal);
    emergencyModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 4rem;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    // Style the modal content to make it bigger
    const modalContent = emergencyModal.querySelector('.emergency-content');
    modalContent.style.cssText = `
        background: white;
        border-radius: 1.5rem;
        padding: 2.5rem;
        max-width: 600px;
        width: 90%;
        max-height: 85vh;
        overflow-y: auto;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        position: relative;
    `;
    
    // Style the header
    const header = emergencyModal.querySelector('.emergency-header');
    header.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
        border-bottom: 2px solid var(--sage-200);
        padding-bottom: 1rem;
    `;
    
    header.querySelector('h2').style.cssText = `
        margin: 0;
        font-size: 1.75rem;
        color: var(--gray-800);
        font-family: var(--font-secondary);
    `;
    
    // Style the close button to make it bigger and more visible
    const closeBtn = emergencyModal.querySelector('.close-modal');
    closeBtn.style.cssText = `
        background: var(--gray-100);
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: var(--gray-600);
        transition: all 0.3s ease;
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        padding: 0;
        font-weight: 300;
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = 'var(--gray-200)';
        this.style.color = 'var(--gray-800)';
        this.style.transform = 'scale(1.1)';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'var(--gray-100)';
        this.style.color = 'var(--gray-600)';
        this.style.transform = 'scale(1)';
    });
    
    // Style the body sections
    const sections = emergencyModal.querySelectorAll('.emergency-section');
    sections.forEach(section => {
        section.style.cssText = `
            margin-bottom: 2rem;
            padding: 1.5rem;
            background: var(--sage-50);
            border-radius: 1rem;
        `;
        
        section.querySelector('h3').style.cssText = `
            margin: 0 0 1rem 0;
            font-size: 1.25rem;
            color: var(--sage-700);
            font-family: var(--font-secondary);
        `;
        
        section.querySelectorAll('p').forEach(p => {
            p.style.cssText = `
                margin: 0.75rem 0;
                color: var(--gray-700);
                line-height: 1.6;
            `;
        });
    });
    
    window.closeEmergencyModal = function() {
        if (document.body.contains(emergencyModal)) {
        document.body.removeChild(emergencyModal);
        }
    };
    
    // Close on background click
    emergencyModal.addEventListener('click', function(e) {
        if (e.target === emergencyModal) {
            closeEmergencyModal();
        }
    });
    
    // Close on Escape key
    const escapeHandler = function(e) {
        if (e.key === 'Escape') {
            closeEmergencyModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);
}

// Quick Wellness Check Function - Multiple Choice Assessment
function quickWellnessCheck() {
    // Prevent body and html scrolling
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    document.body.style.height = '100%';
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.classList.add('wellness-active');

    // Store answers
    let wellnessAnswers = {
        mood: null,
        energy: null,
        stress: null,
        sleep: null,
        support: null
    };

    let currentQuestion = 0;
    const questions = [
        {
            id: 'mood',
            question: 'How are you feeling right now?',
            options: [
                { value: 'excellent', label: '😊 Excellent', desc: 'Feeling great and positive' },
                { value: 'good', label: '🙂 Good', desc: 'Feeling pretty good overall' },
                { value: 'okay', label: '😐 Okay', desc: 'Just okay, nothing special' },
                { value: 'low', label: '😔 Low', desc: 'Feeling down or struggling' }
            ]
        },
        {
            id: 'energy',
            question: 'What\'s your energy level like?',
            options: [
                { value: 'high', label: '⚡ High Energy', desc: 'Feeling energized and ready' },
                { value: 'moderate', label: '🔋 Moderate', desc: 'Steady, balanced energy' },
                { value: 'low', label: '🔋 Low Energy', desc: 'Feeling tired or drained' }
            ]
        },
        {
            id: 'stress',
            question: 'How would you describe your stress level?',
            options: [
                { value: 'calm', label: '😌 Calm & Relaxed', desc: 'Feeling peaceful and at ease' },
                { value: 'mild', label: '😊 Mild Stress', desc: 'A little bit of stress, manageable' },
                { value: 'moderate', label: '😐 Moderate Stress', desc: 'Feeling somewhat stressed' },
                { value: 'high', label: '😣 High Stress', desc: 'Feeling very stressed or overwhelmed' }
            ]
        },
        {
            id: 'sleep',
            question: 'How has your sleep been recently?',
            options: [
                { value: 'great', label: '😴 Restful Sleep', desc: 'Sleeping well and feeling rested' },
                { value: 'fair', label: '😴 Fair Sleep', desc: 'Sleep is okay, could be better' },
                { value: 'poor', label: '😴 Poor Sleep', desc: 'Not sleeping well, feeling tired' }
            ]
        },
        {
            id: 'support',
            question: 'What would help you most right now?',
            options: [
                { value: 'energy', label: '⚡ More Energy', desc: 'Need an energy boost' },
                { value: 'calm', label: '😌 Stress Relief', desc: 'Want to feel more calm' },
                { value: 'sleep', label: '😴 Better Sleep', desc: 'Help with sleep quality' },
                { value: 'movement', label: '🤸 Gentle Movement', desc: 'Want to move my body' },
                { value: 'breathing', label: '🫁 Breathing Practice', desc: 'Need a breathing break' }
            ]
        }
    ];

    const wellnessModal = document.createElement('div');
    wellnessModal.className = 'wellness-modal';
    wellnessModal.id = 'wellnessModal';
    
    function renderQuestion() {
        if (currentQuestion >= questions.length) {
            showResults();
            return;
        }

        const q = questions[currentQuestion];
        const progress = ((currentQuestion + 1) / questions.length) * 100;

    wellnessModal.innerHTML = `
        <div class="modal-content wellness-content">
            <div class="wellness-header">
                    <h2>💚 Wellness Check</h2>
                <button class="close-modal" onclick="closeWellnessModal()">&times;</button>
            </div>
            <div class="wellness-body">
                    <div class="progress-bar-container">
                        <div class="progress-bar" style="width: ${progress}%"></div>
                </div>
                    <p class="question-number">Question ${currentQuestion + 1} of ${questions.length}</p>
                    <h3 class="wellness-question">${q.question}</h3>
                    <div class="wellness-options-grid">
                        ${q.options.map(opt => `
                            <button class="wellness-option-btn" onclick="selectWellnessOption('${q.id}', '${opt.value}')">
                                <span class="option-emoji">${opt.label.split(' ')[0]}</span>
                                <div class="option-content">
                                    <span class="option-label">${opt.label.substring(opt.label.indexOf(' ') + 1)}</span>
                                    <span class="option-desc">${opt.desc}</span>
                </div>
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        // Apply styles
        applyWellnessStyles(wellnessModal);
    }

    function showResults() {
        // Calculate wellness score and description
        let score = 0;
        let description = '';
        let recommendations = [];
        let color = '';

        // Score calculation
        if (wellnessAnswers.mood === 'excellent') score += 4;
        else if (wellnessAnswers.mood === 'good') score += 3;
        else if (wellnessAnswers.mood === 'okay') score += 2;
        else score += 1;

        if (wellnessAnswers.energy === 'high') score += 3;
        else if (wellnessAnswers.energy === 'moderate') score += 2;
        else score += 1;

        if (wellnessAnswers.stress === 'calm') score += 4;
        else if (wellnessAnswers.stress === 'mild') score += 3;
        else if (wellnessAnswers.stress === 'moderate') score += 2;
        else score += 1;

        if (wellnessAnswers.sleep === 'great') score += 3;
        else if (wellnessAnswers.sleep === 'fair') score += 2;
        else score += 1;

        // Determine wellness level
        const maxScore = 14;
        const percentage = (score / maxScore) * 100;

        if (percentage >= 85) {
            description = 'Thriving';
            color = '#10b981';
            recommendations = [
                { text: 'Keep up the great work!', action: 'showExercises("energy")', label: 'Try Energy Exercises' },
                { text: 'Maintain your wellness with gentle movement.', action: 'showExercises("flexibility")', label: 'Gentle Stretches' }
            ];
        } else if (percentage >= 70) {
            description = 'Doing Well';
            color = '#22c55e';
            recommendations = [
                { text: 'You\'re in a good place!', action: 'startBreathing()', label: 'Breathing Practice' },
                { text: 'Continue with mindful practices.', action: 'window.location.href="meditation-breathing-hub.html"', label: 'Meditation Hub' }
            ];
        } else if (percentage >= 50) {
            description = 'Needs Attention';
            color = '#f59e0b';
            recommendations = [
                { text: 'Some gentle support could help.', action: 'startBreathingMode()', label: 'Calming Breath' },
                { text: 'Try stress-relief exercises.', action: 'showExercises("pain")', label: 'Gentle Movement' }
            ];
        } else {
            description = 'Needs Support';
            color = '#ef4444';
            recommendations = [
                { text: 'Let\'s focus on calming practices.', action: 'startBreathingMode()', label: 'Calming Practice' },
                { text: 'Consider reaching out for support.', action: 'emergencyContact()', label: 'Get Support' }
            ];
        }

        wellnessModal.innerHTML = `
            <div class="modal-content wellness-content">
                <div class="wellness-header">
                    <h2>💚 Your Wellness Assessment</h2>
                    <button class="close-modal" onclick="closeWellnessModal()">&times;</button>
                    </div>
                <div class="wellness-body">
                    <div class="wellness-result-card" style="background: linear-gradient(135deg, ${color}15, ${color}05); border-left: 4px solid ${color};">
                        <div class="result-header">
                            <h3 style="color: ${color}; margin: 0;">${description}</h3>
                            <div class="wellness-score" style="color: ${color};">
                                ${Math.round(percentage)}% Wellness
                </div>
                    </div>
                        <div class="wellness-insights">
                            ${generateInsights()}
                </div>
                    </div>
                    <div class="recommendations-section">
                        <h4>💡 Recommended for You</h4>
                        ${recommendations.map((rec, index) => `
                            <button class="recommendation-btn" data-action="${rec.action}" data-action-index="${index}">
                                ${rec.label}
                            </button>
                        `).join('')}
                    </div>
                    <button class="retake-btn" onclick="restartWellnessCheck()">🔄 Take Check Again</button>
            </div>
        </div>
    `;

        applyWellnessStyles(wellnessModal);
        
        // Attach event listeners to recommendation buttons
        wellnessModal.querySelectorAll('.recommendation-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.getAttribute('data-action');
                
                // Close the wellness modal first
                closeWellnessModal();
                
                // Execute the action after a short delay to allow modal to close
                setTimeout(() => {
                    try {
                        // Handle different action types
                        if (action.includes('showExercises')) {
                            // Extract category from showExercises("category") or showExercises('category')
                            const match = action.match(/showExercises\(["']([^"']+)["']\)/);
                            if (match && typeof window.showExercises === 'function') {
                                window.showExercises(match[1]);
                            } else {
                                console.error('showExercises function not found or invalid action:', action);
                            }
                        } else if (action.includes('startBreathingMode')) {
                            if (typeof window.startBreathingMode === 'function') {
                                window.startBreathingMode();
                            } else {
                                console.error('startBreathingMode function not found');
                            }
                        } else if (action.includes('startBreathing')) {
                            if (typeof window.startBreathing === 'function') {
                                window.startBreathing();
                            } else {
                                console.error('startBreathing function not found');
                            }
                        } else if (action.includes('emergencyContact')) {
                            // emergencyContact is a function declaration, so it's globally available
                            if (typeof emergencyContact === 'function') {
                                emergencyContact();
                            } else if (typeof window.emergencyContact === 'function') {
                                window.emergencyContact();
                            } else {
                                console.error('emergencyContact function not found');
                            }
                        } else if (action.includes('window.location.href') || action.includes('location.href')) {
                            // Extract URL from window.location.href="url" or location.href="url"
                            const match = action.match(/(?:window\.)?location\.href\s*=\s*["']([^"']+)["']/);
                            if (match) {
                                window.location.href = match[1];
                            } else {
                                console.error('Could not extract URL from action:', action);
                            }
                        } else {
                            // Fallback: try to evaluate the action directly
                            console.log('Attempting to evaluate action directly:', action);
                            eval(action);
                        }
                    } catch (error) {
                        console.error('Error executing recommendation action:', error, 'Action was:', action);
                        // Try one more time with direct evaluation
                        try {
                            eval(action);
                        } catch (e) {
                            console.error('Failed to execute action after fallback:', action, e);
                            alert('Unable to execute this action. Please try navigating manually.');
                        }
                    }
                }, 150);
            });
        });
    }

    function generateInsights() {
        let insights = [];
        
        if (wellnessAnswers.mood === 'low' || wellnessAnswers.mood === 'okay') {
            insights.push('Your mood could use some support. Consider gentle movement or breathing exercises.');
        }
        
        if (wellnessAnswers.energy === 'low') {
            insights.push('Your energy is low. Try some energizing breathing or light movement.');
        }
        
        if (wellnessAnswers.stress === 'high' || wellnessAnswers.stress === 'moderate') {
            insights.push('You\'re experiencing stress. Calming practices like deep breathing can help.');
        }
        
        if (wellnessAnswers.sleep === 'poor') {
            insights.push('Sleep quality matters. Evening relaxation practices may help improve rest.');
        }

        if (insights.length === 0) {
            insights.push('You\'re doing well overall! Keep up your wellness practices.');
        }

        return insights.map(insight => `<p class="insight-item">${insight}</p>`).join('');
    }

    window.selectWellnessOption = function(questionId, value) {
        wellnessAnswers[questionId] = value;
        currentQuestion++;
        renderQuestion();
    };

    window.restartWellnessCheck = function() {
        wellnessAnswers = { mood: null, energy: null, stress: null, sleep: null, support: null };
        currentQuestion = 0;
        renderQuestion();
    };

    renderQuestion();
    
    document.body.appendChild(wellnessModal);
    // Apply styles to modal
    function applyWellnessStyles(modal) {
        modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        width: 100vw;
        height: 100vh;
        max-width: 100vw;
        max-height: 100vh;
            background: rgba(0, 0, 0, 0.75);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
        overflow: hidden;
        overscroll-behavior: none;
        touch-action: none;
        padding: 1rem;
        box-sizing: border-box;
    `;

        const content = modal.querySelector('.wellness-content');
        if (content) {
            content.style.cssText = `
            width: 100%;
                max-width: 600px;
            background: white;
            border-radius: 24px;
                padding: 2.5rem;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            display: flex;
            flex-direction: column;
                gap: 1.5rem;
            box-sizing: border-box;
                max-height: 90vh;
                overflow-y: auto;
            `;
        }

        const header = modal.querySelector('.wellness-header');
        if (header) {
            header.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: space-between;
                margin-bottom: 1rem;
            `;
            header.querySelector('h2').style.cssText = `
                margin: 0;
                font-size: 1.75rem;
                font-weight: 700;
                color: var(--gray-800);
                font-family: var(--font-secondary);
            `;
        }

        const closeBtn = modal.querySelector('.close-modal');
        if (closeBtn) {
            closeBtn.style.cssText = `
                width: 40px;
                height: 40px;
                border-radius: 50%;
                border: none;
                background: var(--gray-100);
                cursor: pointer;
                font-size: 1.5rem;
                color: var(--gray-600);
            display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.2s ease;
            `;
            closeBtn.addEventListener('mouseenter', () => {
                closeBtn.style.background = 'var(--gray-200)';
            });
            closeBtn.addEventListener('mouseleave', () => {
                closeBtn.style.background = 'var(--gray-100)';
            });
        }

        // Progress bar
        const progressContainer = modal.querySelector('.progress-bar-container');
        if (progressContainer) {
            progressContainer.style.cssText = `
                width: 100%;
                height: 6px;
                background: var(--gray-200);
                border-radius: 3px;
                overflow: hidden;
                margin-bottom: 1rem;
            `;
            const progressBar = modal.querySelector('.progress-bar');
            if (progressBar) {
                progressBar.style.cssText = `
                    height: 100%;
                    background: linear-gradient(90deg, var(--sage-500), var(--sage-600));
                    border-radius: 3px;
                    transition: width 0.3s ease;
                `;
            }
        }

        // Question number
        const questionNum = modal.querySelector('.question-number');
        if (questionNum) {
            questionNum.style.cssText = `
                font-size: 0.85rem;
                color: var(--gray-500);
                margin-bottom: 0.5rem;
                font-weight: 500;
            `;
        }

        // Question text
        const question = modal.querySelector('.wellness-question');
        if (question) {
            question.style.cssText = `
                font-size: 1.5rem;
                font-weight: 600;
                color: var(--gray-800);
                margin: 0 0 1.5rem 0;
                font-family: var(--font-secondary);
            `;
        }

        // Options grid
        const optionsGrid = modal.querySelector('.wellness-options-grid');
        if (optionsGrid) {
            optionsGrid.style.cssText = `
                display: grid;
                grid-template-columns: 1fr;
                gap: 1rem;
            `;
        }

        // Option buttons
        modal.querySelectorAll('.wellness-option-btn').forEach(btn => {
            btn.style.cssText = `
                display: flex;
                align-items: center;
                gap: 1rem;
                padding: 1.25rem;
                border: 2px solid var(--gray-200);
                border-radius: 1rem;
                background: white;
                cursor: pointer;
                transition: all 0.3s ease;
                text-align: left;
            `;
            btn.querySelector('.option-emoji').style.cssText = `
                font-size: 2rem;
                flex-shrink: 0;
            `;
            btn.querySelector('.option-content').style.cssText = `
                display: flex;
                flex-direction: column;
                gap: 0.25rem;
                flex: 1;
            `;
            btn.querySelector('.option-label').style.cssText = `
                font-size: 1.1rem;
                font-weight: 600;
                color: var(--gray-800);
            `;
            btn.querySelector('.option-desc').style.cssText = `
                font-size: 0.9rem;
                color: var(--gray-600);
            `;
        btn.addEventListener('mouseenter', () => {
                btn.style.borderColor = 'var(--sage-400)';
                btn.style.background = 'var(--sage-50)';
                btn.style.transform = 'translateY(-2px)';
                btn.style.boxShadow = '0 4px 12px rgba(34, 197, 94, 0.15)';
        });
        btn.addEventListener('mouseleave', () => {
                btn.style.borderColor = 'var(--gray-200)';
                btn.style.background = 'white';
            btn.style.transform = '';
            btn.style.boxShadow = '';
        });
    });

        // Results styling
        const resultCard = modal.querySelector('.wellness-result-card');
        if (resultCard) {
            resultCard.style.cssText = `
                padding: 2rem;
                border-radius: 1rem;
                margin-bottom: 1.5rem;
            `;
        }

        const resultHeader = modal.querySelector('.result-header');
        if (resultHeader) {
            resultHeader.style.cssText = `
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1rem;
            `;
        }

        const wellnessScore = modal.querySelector('.wellness-score');
        if (wellnessScore) {
            wellnessScore.style.cssText = `
                font-size: 1.5rem;
                font-weight: 700;
            `;
        }

        const insights = modal.querySelector('.wellness-insights');
        if (insights) {
            insights.style.cssText = `
                margin-top: 1rem;
            `;
            insights.querySelectorAll('.insight-item').forEach(item => {
                item.style.cssText = `
                    margin: 0.75rem 0;
                    color: var(--gray-700);
                    line-height: 1.6;
                `;
            });
        }

        const recommendations = modal.querySelector('.recommendations-section');
        if (recommendations) {
            recommendations.style.cssText = `
                margin-top: 1.5rem;
            `;
            recommendations.querySelector('h4').style.cssText = `
                font-size: 1.2rem;
                font-weight: 600;
                color: var(--gray-800);
                margin-bottom: 1rem;
            `;
        }

        modal.querySelectorAll('.recommendation-btn').forEach(btn => {
            btn.style.cssText = `
                width: 100%;
                padding: 1.25rem 1.5rem;
                border: none;
                border-radius: 0.875rem;
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                font-weight: 700;
                font-size: 1.1rem;
                cursor: pointer;
                margin-bottom: 1rem;
                transition: all 0.3s ease;
                box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
                text-align: center;
                display: block;
            `;
        btn.addEventListener('mouseenter', () => {
                btn.style.transform = 'translateY(-3px)';
                btn.style.boxShadow = '0 8px 20px rgba(16, 185, 129, 0.4)';
                btn.style.background = 'linear-gradient(135deg, #059669, #047857)';
        });
        btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
                btn.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
                btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        });
    });

        const retakeBtn = modal.querySelector('.retake-btn');
        if (retakeBtn) {
            retakeBtn.style.cssText = `
                width: 100%;
                padding: 0.75rem;
                border: 2px solid var(--gray-300);
                border-radius: 0.75rem;
                background: white;
                color: var(--gray-700);
                font-weight: 600;
                cursor: pointer;
                margin-top: 1rem;
                transition: all 0.3s ease;
            `;
            retakeBtn.addEventListener('mouseenter', () => {
                retakeBtn.style.borderColor = 'var(--sage-400)';
                retakeBtn.style.background = 'var(--sage-50)';
            });
            retakeBtn.addEventListener('mouseleave', () => {
                retakeBtn.style.borderColor = 'var(--gray-300)';
                retakeBtn.style.background = 'white';
            });
        }
    }

    window.closeWellnessModal = function() {
        // Restore body scrolling
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.width = '';
        document.body.style.height = '';
        document.documentElement.style.overflow = '';
        document.documentElement.classList.remove('wellness-active');

        const modal = document.getElementById('wellnessModal');
        if (modal) {
            document.body.removeChild(modal);
        }
    };
}

// Additional helper functions
function showCalendar() {
    alert('Personal calendar feature coming soon! For now, please check our schedule section.');
}

function showProgress() {
    alert('Progress tracking feature coming soon! Keep practicing for amazing results.');
}

function startMeditation() {
    alert('Guided meditation sessions coming soon! For now, try our breathing exercises.');
} 

/**
 * ==============================================
 * DARK MODE TOGGLE
 * ==============================================
 */

function initializeDarkMode() {
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('chairYogaTheme');
    if (savedTheme) {
        isDarkMode = savedTheme === 'dark';
        document.body.classList.toggle('dark', isDarkMode);
    }
    
    updateDarkModeIcon();
}

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark', isDarkMode);
    
    // Save preference
    localStorage.setItem('chairYogaTheme', isDarkMode ? 'dark' : 'light');
    
    updateDarkModeIcon();
    
    // Animate the toggle
    const toggle = document.querySelector('.dark-mode-toggle');
    toggle.style.transform = 'rotate(360deg) scale(1.2)';
    setTimeout(() => {
        toggle.style.transform = '';
    }, 300);
}

function updateDarkModeIcon() {
    const toggle = document.querySelector('.dark-mode-toggle');
    toggle.textContent = isDarkMode ? '☀️' : '🌙';
}

// Make toggleDarkMode globally accessible
window.toggleDarkMode = toggleDarkMode;

/**
 * ==============================================
 * BREATHING MODE & WELLNESS FEATURES
 * ==============================================
 */

function initializeBreathingMode() {
    // Add breathing animations to icons
    const breathingIcons = document.querySelectorAll('.breathing-icon, .breath-icon');
    breathingIcons.forEach(icon => {
        icon.style.animation = 'breathe 4s ease-in-out infinite';
    });
}

function startBreathingMode() {
    if (isBreathingMode) {
        stopBreathingMode();
        return;
    }
    
    isBreathingMode = true;
    
    // Prevent body and html scrolling
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    document.body.style.height = '100%';
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.classList.add('breathing-active');
    
    // Create breathing overlay
    const overlay = document.createElement('div');
    overlay.className = 'breathing-overlay';
    overlay.innerHTML = `
        <button class="close-breathing" onclick="stopBreathingMode()">×</button>
        <div class="breathing-container">
            <div class="breathing-circle">
                <div class="breathing-text">
                    <p class="breathing-instruction">Breathe</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Add breathing overlay styles
    const breathingStyles = `
        .breathing-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            width: 100vw;
            height: 100vh;
            max-width: 100vw;
            max-height: 100vh;
            background: linear-gradient(135deg, rgba(34, 197, 94, 0.95), rgba(139, 92, 246, 0.95));
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            overflow: hidden;
            overscroll-behavior: none;
            touch-action: none;
        }
        
        html.breathing-active {
            overflow: hidden;
            position: fixed;
            width: 100%;
            height: 100%;
        }
        
        .breathing-container {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .breathing-circle {
            width: 300px;
            height: 300px;
            background: rgba(255, 255, 255, 0.15);
            border: 4px solid rgba(255, 255, 255, 0.4);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: breathingCircle 4s ease-in-out infinite;
            box-shadow: 0 0 40px rgba(255, 255, 255, 0.2),
                        inset 0 0 40px rgba(255, 255, 255, 0.1);
        }
        
        .breathing-text {
            text-align: center;
            color: white;
        }
        
        .breathing-instruction {
            font-size: 2rem;
            font-weight: 300;
            letter-spacing: 0.1em;
            margin: 0;
            opacity: 0.9;
            animation: breathingText 4s ease-in-out infinite;
        }
        
        .close-breathing {
            position: absolute;
            top: 30px;
            right: 30px;
            background: rgba(255, 255, 255, 0.2);
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: white;
            font-size: 2.5rem;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            line-height: 1;
            z-index: 10001;
        }
        
        .close-breathing:hover {
            background: rgba(255, 255, 255, 0.3);
            border-color: rgba(255, 255, 255, 0.5);
            transform: scale(1.1);
        }
        
        @keyframes breathingCircle {
            0%, 100% { 
                transform: scale(1);
                opacity: 0.6;
            }
            50% { 
                transform: scale(1.3);
                opacity: 0.9;
            }
        }
        
        @keyframes breathingText {
            0%, 100% { 
                opacity: 0.7;
                transform: scale(1);
            }
            50% { 
                opacity: 1;
                transform: scale(1.05);
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = breathingStyles;
    document.head.appendChild(styleSheet);
}

function stopBreathingMode() {
    isBreathingMode = false;
    
    // Restore body scrolling
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
    document.body.style.height = '';
    document.documentElement.style.overflow = '';
    document.documentElement.classList.remove('breathing-active');
    
    const overlay = document.querySelector('.breathing-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// Make breathing functions globally accessible
window.startBreathingMode = startBreathingMode;
window.stopBreathingMode = stopBreathingMode;

/**
 * ==============================================
 * EXERCISE MODALS & INTERACTIONS
 * ==============================================
 */

function initializeExerciseModals() {
    // Exercise data remains the same
    window.exerciseData = {
        energy: [
            { name: 'Seated Sun Salutation', duration: '5 min', description: 'Gentle flowing movements to energize your body' },
            { name: 'Shoulder Rolls', duration: '3 min', description: 'Release tension and improve circulation' },
            { name: 'Seated Twist', duration: '4 min', description: 'Gentle spinal rotation for energy flow' },
            { name: 'Arm Circles', duration: '2 min', description: 'Simple movements to wake up your arms' }
        ],
        sleep: [
            { name: 'Progressive Relaxation', duration: '10 min', description: 'Systematically relax each muscle group' },
            { name: 'Deep Breathing', duration: '5 min', description: 'Calming breath work for better sleep' },
            { name: 'Gentle Neck Stretches', duration: '3 min', description: 'Release tension from the day' },
            { name: 'Seated Forward Fold', duration: '5 min', description: 'Calming pose to prepare for rest' }
        ],
        pain: [
            { name: 'Lower Back Relief', duration: '8 min', description: 'Gentle movements for back pain relief' },
            { name: 'Neck and Shoulder Release', duration: '6 min', description: 'Target common tension areas' },
            { name: 'Hip Flexor Stretch', duration: '5 min', description: 'Open tight hips from sitting' },
            { name: 'Wrist and Ankle Rolls', duration: '3 min', description: 'Improve circulation and reduce stiffness' }
        ],
        flexibility: [
            { name: 'Seated Cat-Cow', duration: '4 min', description: 'Improve spinal flexibility' },
            { name: 'Side Stretches', duration: '5 min', description: 'Open up the side body' },
            { name: 'Seated Pigeon', duration: '6 min', description: 'Hip opener adapted for chair' },
            { name: 'Ankle Stretches', duration: '3 min', description: 'Improve ankle mobility' }
        ],
        balance: [
            { name: 'Seated Mountain Pose', duration: '3 min', description: 'Find your center and improve posture' },
            { name: 'Single Leg Extensions', duration: '5 min', description: 'Build core strength and stability' },
            { name: 'Seated Marching', duration: '4 min', description: 'Gentle balance challenge' },
            { name: 'Chair Warrior III', duration: '6 min', description: 'Modified standing pose for balance' }
        ],
        stress: [
            { name: '4-7-8 Breathing', duration: '5 min', description: 'Powerful breathing technique for instant calm' },
            { name: 'Body Scan Meditation', duration: '10 min', description: 'Mindful awareness to release stress' },
            { name: 'Guided Visualization', duration: '8 min', description: 'Mental journey to peaceful places' },
            { name: 'Loving-Kindness Practice', duration: '6 min', description: 'Cultivate compassion and reduce anxiety' }
        ]
    };
}

function showExercises(category) {
    // Special handling for categories with dedicated pages - open in same tab
    if (category === 'energy') {
        window.location.href = 'energy-boosters.html';
        return;
    }
    
    if (category === 'sleep') {
        window.location.href = 'sleep-relaxation.html';
        return;
    }
    
    if (category === 'pain') {
        window.location.href = 'pain-relief.html';
        return;
    }
    
    if (category === 'flexibility') {
        window.location.href = 'flexibility.html';
        return;
    }
    
    if (category === 'balance') {
        window.location.href = 'balance.html';
        return;
    }
    
    if (category === 'core') {
        window.location.href = 'core.html';
        return;
    }
    
    // For remaining categories, show modal (temporary)
    const exercises = window.exerciseData[category];
    if (!exercises) return;

    const modal = document.createElement('div');
    modal.className = 'exercise-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${category.charAt(0).toUpperCase() + category.slice(1)} Exercises</h2>
                <button class="close-modal" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div style="text-align: center; padding: 2rem; background: linear-gradient(135deg, #eff6ff, #dbeafe); border-radius: 1rem; margin-bottom: 2rem;">
                    <h3 style="color: #1d4ed8; margin-bottom: 1rem;">🚧 Complete Interactive Experience Coming Soon!</h3>
                    <p style="color: #475569;">We're working on a beautiful dedicated page for this category with interactive timers, detailed instructions, and progress tracking.</p>
                </div>
                ${exercises.map(exercise => `
                    <div class="exercise-item">
                        <div class="exercise-info">
                            <h3>${exercise.name}</h3>
                            <p>${exercise.description}</p>
                            <span class="exercise-duration">${exercise.duration}</span>
                        </div>
                        <button class="btn-primary" onclick="startExercise('${exercise.name}')">Start Exercise</button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    
    // Add modal styles
    if (!document.querySelector('#modal-styles')) {
        const modalStyles = document.createElement('style');
        modalStyles.id = 'modal-styles';
        modalStyles.textContent = `
            .exercise-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                backdrop-filter: blur(10px);
            }
            .modal-content {
                background: white;
                border-radius: 1.5rem;
                padding: 2rem;
                max-width: 600px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
            }
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1.5rem;
                border-bottom: 1px solid var(--gray-200);
                padding-bottom: 1rem;
            }
            .close-modal {
                background: none;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: var(--gray-500);
                transition: color 0.3s ease;
            }
            .close-modal:hover {
                color: var(--gray-700);
            }
            .exercise-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem;
                border: 1px solid var(--gray-200);
                border-radius: 1rem;
                margin-bottom: 1rem;
                transition: all 0.3s ease;
            }
            .exercise-item:hover {
                box-shadow: 0 8px 25px rgba(34, 197, 94, 0.15);
                transform: translateY(-2px);
            }
            .exercise-info h3 {
                margin: 0 0 0.5rem 0;
                color: var(--gray-800);
                font-family: var(--font-secondary);
            }
            .exercise-info p {
                margin: 0 0 0.5rem 0;
                color: var(--gray-600);
            }
            .exercise-duration {
                background: var(--sage-600);
                color: white;
                padding: 0.25rem 0.75rem;
                border-radius: 1rem;
                font-size: 0.875rem;
                font-weight: 500;
            }
        `;
        document.head.appendChild(modalStyles);
    }
}

function closeModal() {
    const modal = document.querySelector('.exercise-modal');
    if (modal) {
        modal.style.opacity = '0';
        modal.style.transform = 'scale(0.9)';
        setTimeout(() => modal.remove(), 300);
    }
}

function startExercise(exerciseName) {
    closeModal();
    
    // Create a beautiful notification
    const notification = document.createElement('div');
    notification.className = 'exercise-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">🧘‍♀️</div>
            <h3>Starting: ${exerciseName}</h3>
            <p>Find a comfortable position and follow along</p>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Add notification styles
    if (!document.querySelector('#notification-styles')) {
        const notificationStyles = document.createElement('style');
        notificationStyles.id = 'notification-styles';
        notificationStyles.textContent = `
            .exercise-notification {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%) scale(0);
                background: linear-gradient(135deg, var(--sage-500), var(--sage-600));
                color: white;
                padding: 2rem;
                border-radius: 1.5rem;
                z-index: 10000;
                text-align: center;
                box-shadow: 0 25px 50px rgba(34, 197, 94, 0.4);
                animation: notificationPop 3s ease-in-out forwards;
            }
            .notification-icon {
                font-size: 3rem;
                margin-bottom: 1rem;
                animation: breathe 2s ease-in-out infinite;
            }
            .notification-content h3 {
                margin: 0 0 0.5rem 0;
                font-family: var(--font-secondary);
            }
            .notification-content p {
                margin: 0;
                opacity: 0.9;
            }
            @keyframes notificationPop {
                0% { transform: translate(-50%, -50%) scale(0); }
                20% { transform: translate(-50%, -50%) scale(1.1); }
                40% { transform: translate(-50%, -50%) scale(1); }
                90% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
                100% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
            }
        `;
        document.head.appendChild(notificationStyles);
    }
    
    setTimeout(() => notification.remove(), 3000);
}

// Make modal functions globally accessible
window.showExercises = showExercises;
window.closeModal = closeModal;
window.startExercise = startExercise;

/**
 * ==============================================
 * ACCESSIBILITY FEATURES
 * ==============================================
 */

function initializeAccessibility() {
    // Add focus management for keyboard navigation
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    
    // Trap focus in modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
            stopBreathingMode();
        }
        
        const modal = document.querySelector('.exercise-modal, .breathing-overlay');
        if (modal && e.key === 'Tab') {
            const focusable = modal.querySelectorAll(focusableElements);
            const firstFocusable = focusable[0];
            const lastFocusable = focusable[focusable.length - 1];
            
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }
    });
    
    // Add aria-live regions for screen readers
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.style.cssText = 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;';
    document.body.appendChild(liveRegion);
    
    window.announceToScreenReader = function(message) {
        liveRegion.textContent = message;
    };
}

/**
 * ==============================================
 * IDLE ANIMATIONS & EFFECTS
 * ==============================================
 */

function startIdleAnimations() {
    // Add gentle floating animations to decorative elements
    const floatingElements = document.querySelectorAll('.float-element');
    floatingElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 2}s`;
    });
    
    // Add breathing animation to wellness icons
    const wellnessIcons = document.querySelectorAll('.wellness-icon');
    wellnessIcons.forEach(icon => {
        if (icon.classList.contains('breathing-icon')) {
            icon.style.animation = 'breathe 4s ease-in-out infinite';
        } else if (icon.classList.contains('rotating-icon')) {
            icon.style.animation = 'rotate 20s linear infinite';
        } else if (icon.classList.contains('wave-icon')) {
            icon.style.animation = 'float 3s ease-in-out infinite';
        }
    });
    
    // Add pulse animation to exercise icons
    const exerciseIcons = document.querySelectorAll('.pulse-icon');
    exerciseIcons.forEach((icon, index) => {
        icon.style.animation = `breathe 3s ease-in-out infinite ${index * 0.5}s`;
    });
}

/**
 * ==============================================
 * DEMO FUNCTIONS FOR COMMUNITY ACTIONS
 * ==============================================
 */

window.joinDiscussion = function() {
    window.announceToScreenReader('Opening community discussion forum');
    const notification = createNotification('💬', 'Community Forum', 'Connecting you with our wellness community...');
    setTimeout(() => notification.remove(), 3000);
};

window.readStories = function() {
    window.announceToScreenReader('Loading success stories');
    const notification = createNotification('📖', 'Success Stories', 'Loading inspiring transformation stories...');
    setTimeout(() => notification.remove(), 3000);
};

window.getSupport = function() {
    window.announceToScreenReader('Connecting with support team');
    const notification = createNotification('🤝', 'Live Support', 'Connecting you with our wellness experts...');
    setTimeout(() => notification.remove(), 3000);
};

window.playGames = function() {
    window.location.href = 'memory-games.html';
};

window.startBreathing = function() {
    // Navigate to meditation breathing hub and scroll to breathing techniques
    window.location.href = 'meditation-breathing-hub.html#breathing-techniques';
};


function createNotification(icon, title, message) {
    const notification = document.createElement('div');
    notification.className = 'demo-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">${icon}</div>
            <h3>${title}</h3>
            <p>${message}</p>
        </div>
    `;
    
    if (!document.querySelector('#demo-notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'demo-notification-styles';
        styles.textContent = `
            .demo-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, var(--sage-500), var(--lavender-500));
                color: white;
                padding: 1.5rem;
                border-radius: 1rem;
                z-index: 9999;
                max-width: 300px;
                box-shadow: 0 15px 30px rgba(34, 197, 94, 0.3);
                animation: slideInRight 0.5s ease-out;
            }
            .demo-notification .notification-icon {
                font-size: 2rem;
                margin-bottom: 0.5rem;
            }
            .demo-notification h3 {
                margin: 0 0 0.25rem 0;
                font-size: 1.1rem;
            }
            .demo-notification p {
                margin: 0;
                font-size: 0.9rem;
                opacity: 0.9;
            }
            @keyframes slideInRight {
                0% { transform: translateX(100%); opacity: 0; }
                100% { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    return notification;
}

/**
 * ==============================================
 * TESTIMONIAL SLIDER (FOR COMMUNITY SECTION)
 * ==============================================
 */

function initializeTestimonialSlider() {
    const testimonials = [
        {
            text: "Chair yoga has transformed my daily routine. The gentle movements help me feel energized and peaceful.",
            author: "Margaret S.",
            age: "Age 72",
            avatar: "👵"
        },
        {
            text: "I never thought I could do yoga, but chair yoga made it accessible for me. My flexibility has improved so much!",
            author: "Robert K.",
            age: "Age 68",
            avatar: "👴"
        },
        {
            text: "The breathing exercises help me manage my anxiety. I feel more centered and calm throughout the day.",
            author: "Eleanor M.",
            age: "Age 75",
            avatar: "👩‍🦳"
        }
    ];
    
    let currentTestimonial = 0;
    
    setInterval(() => {
        const testimonialElement = document.querySelector('.testimonial');
        if (testimonialElement) {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            const nextTestimonial = testimonials[currentTestimonial];
            
            testimonialElement.style.opacity = '0';
            setTimeout(() => {
                testimonialElement.querySelector('p').textContent = nextTestimonial.text;
                testimonialElement.querySelector('h4').textContent = nextTestimonial.author;
                testimonialElement.querySelector('span').textContent = nextTestimonial.age;
                testimonialElement.querySelector('.author-avatar').textContent = nextTestimonial.avatar;
                testimonialElement.style.opacity = '1';
            }, 500);
        }
    }, 5000);
}

// Initialize testimonial slider when DOM is ready
document.addEventListener('DOMContentLoaded', initializeTestimonialSlider);

/**
 * ==============================================
 * SCROLL PROGRESS & ADDITIONAL FEATURES
 * ==============================================
 */

// More aggressive throttling for scroll progress
let progressTimeout;
let lastProgressUpdate = 0;

function updateScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress-bar');
    
    if (!progressBar) return;
    
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = Math.min((scrollTop / scrollHeight) * 100, 100);
    
    // Use transform instead of width for better performance
    progressBar.style.transform = `scaleX(${scrollProgress / 100})`;
}

// Heavily throttled scroll progress tracking
function throttledScrollProgress() {
    const now = Date.now();
    if (now - lastProgressUpdate < 100) return; // Update only 10 times per second
    
    lastProgressUpdate = now;
    
    if (progressTimeout) {
        cancelAnimationFrame(progressTimeout);
    }
    
    progressTimeout = requestAnimationFrame(updateScrollProgress);
}

// Add optimized scroll progress tracking
window.addEventListener('scroll', throttledScrollProgress, { passive: true });

/**
 * ==============================================
 * FOOTER INTERACTION FUNCTIONS
 * ==============================================
 */

window.openSocial = function(platform) {
    const urls = {
        facebook: 'https://facebook.com/easeandbreathe',
        youtube: 'https://youtube.com/easeandbreathe',
        instagram: 'https://instagram.com/easeandbreathe'
    };
    
    const notification = createNotification('📱', 'Social Media', `Opening ${platform.charAt(0).toUpperCase() + platform.slice(1)}...`);
    setTimeout(() => notification.remove(), 3000);
    
    // In a real app, this would open the social media link
    console.log(`Opening ${platform}: ${urls[platform]}`);
};

window.subscribeNewsletter = function() {
    const emailInput = document.querySelector('.newsletter-input');
    const email = emailInput?.value;
    
    if (!email || !email.includes('@')) {
        const notification = createNotification('❌', 'Invalid Email', 'Please enter a valid email address');
        setTimeout(() => notification.remove(), 3000);
        return;
    }
    
    // Clear input
    if (emailInput) emailInput.value = '';
    
    const notification = createNotification('✅', 'Subscribed!', `Welcome to our wellness community, ${email.split('@')[0]}!`);
    setTimeout(() => notification.remove(), 4000);
    
    window.announceToScreenReader('Successfully subscribed to newsletter');
};

window.showHelp = function() {
    window.location.href = 'help-center.html';
};

window.showContact = function() {
    const notification = createNotification('📞', 'Contact Us', 'Opening contact information and support options...');
    setTimeout(() => notification.remove(), 3000);
};

window.showAccessibility = function() {
    window.location.href = 'accessibility.html';
};

window.showPrivacy = function() {
    window.location.href = 'privacy.html';
};

/**
 * ==============================================
 * ENHANCED ACCESSIBILITY FEATURES
 * ==============================================
 */

// Add high contrast toggle
window.toggleHighContrast = function() {
    document.body.classList.toggle('high-contrast');
    const isHighContrast = document.body.classList.contains('high-contrast');
    localStorage.setItem('chairYogaHighContrast', isHighContrast.toString());
    
    window.announceToScreenReader(`High contrast mode ${isHighContrast ? 'enabled' : 'disabled'}`);
};

// Add font size controls
window.increaseFontSize = function() {
    const currentSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const newSize = Math.min(currentSize + 2, 24);
    document.documentElement.style.fontSize = `${newSize}px`;
    localStorage.setItem('chairYogaFontSize', newSize.toString());
    
    window.announceToScreenReader(`Font size increased to ${newSize} pixels`);
};

window.decreaseFontSize = function() {
    const currentSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const newSize = Math.max(currentSize - 2, 12);
    document.documentElement.style.fontSize = `${newSize}px`;
    localStorage.setItem('chairYogaFontSize', newSize.toString());
    
    window.announceToScreenReader(`Font size decreased to ${newSize} pixels`);
};

// Add reduced motion toggle
window.toggleReducedMotion = function() {
    document.body.classList.toggle('reduce-motion');
    const isReduced = document.body.classList.contains('reduce-motion');
    localStorage.setItem('chairYogaReducedMotion', isReduced.toString());
    
    window.announceToScreenReader(`Animations ${isReduced ? 'reduced' : 'enabled'}`);
};

// Load accessibility preferences
function loadAccessibilityPreferences() {
    const highContrast = localStorage.getItem('chairYogaHighContrast') === 'true';
    const fontSize = localStorage.getItem('chairYogaFontSize');
    const reducedMotion = localStorage.getItem('chairYogaReducedMotion') === 'true';
    
    if (highContrast) {
        document.body.classList.add('high-contrast');
    }
    
    if (fontSize) {
        document.documentElement.style.fontSize = `${fontSize}px`;
    }
    
    if (reducedMotion) {
        document.body.classList.add('reduce-motion');
    }
}

// Initialize accessibility preferences on load
document.addEventListener('DOMContentLoaded', loadAccessibilityPreferences);

/**
 * ==============================================
 * LOCATIONS PAGE FUNCTIONS
 * ==============================================
 */

window.viewLocation = function(locationId) {
    // Remove any existing modal first
    const existingModal = document.querySelector('.location-modal');
    if (existingModal) {
        existingModal.remove();
    }

    const locations = {
        downtown: {
            name: "Brandon Wilde",
            address: "4275 Owens Rd, Evans, GA 30809",
            description: "Our sessions at Brandon Wilde are specifically designed for dementia residents, focusing on gentle movements, calming breathing exercises, and sensory engagement. We create a safe, supportive environment that helps residents maintain mobility, reduce anxiety, and experience moments of peace and connection through adapted chair yoga practices.",
            features: ["Chair Yoga", "Meditation", "Group Classes", "Dementia Centered", "Senior Focus"],
            hours: "Wed: 6:00 PM to 7:00 PM"
        },
        riverside: {
            name: "Sodalis Martinez",
            address: "515 The Pass, Martinez, GA 30907",
            description: "Our sessions at Sodalis Martinez provide gentle chair yoga and wellness activities designed for residents. We focus on creating a calm, supportive environment that promotes physical mobility, mental relaxation, and social connection through accessible movement and breathing exercises.",
            features: ["Chair Yoga", "Group Classes", "Accessible", "Senior Focus", "Wellness Activities"],
            hours: "Not Decided"
        },
        suburban: {
            name: "Suburban Sanctuary",
            address: "789 Peaceful Plaza, Suburbia",
            description: "A quiet neighborhood location with a cozy atmosphere and convenient amenities.",
            features: ["Chair Yoga", "Café", "Bus Route", "Quiet Environment", "Community Focus"],
            hours: "Tue-Sun: 10:00 AM - 6:00 PM"
        },
        senior: {
            name: "Stevens Park Health & Rehabilitation",
            address: "820 Stevens Creek Rd, Augusta, GA 30907",
            description: "Specially designed for seniors with extra accessibility features and community programs.",
            features: ["Chair Yoga", "Group Classes", "Senior Focus", "Medical Support"],
            hours: "Saturday: 12:00 PM to 1:00 PM"
        }
    };

    const location = locations[locationId];
    if (!location) {
        console.error('Location not found:', locationId);
        return;
    }
    
    // Add modal styles if not already present
    if (!document.querySelector('#location-modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'location-modal-styles';
        styles.textContent = `
            .location-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.7);
                display: flex;
                justify-content: center;
                align-items: flex-start;
                padding-top: 5rem;
                z-index: 10000;
                backdrop-filter: blur(5px);
                animation: fadeIn 0.3s ease;
            }
            @keyframes fadeIn {
                from {
                    opacity: 0;
                }
                to {
                    opacity: 1;
                }
            }
            @keyframes fadeOut {
                from {
                    opacity: 1;
                }
                to {
                    opacity: 0;
                }
            }
            .location-modal-content {
                background: white !important;
                border-radius: 1.5rem;
                padding: 2rem;
                max-width: 600px;
                width: 90%;
                max-height: 85vh;
                overflow-y: auto;
                box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
                animation: slideUp 0.3s ease;
                position: relative;
                z-index: 10001;
            }
            @keyframes slideUp {
                from {
                    transform: translateY(30px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
            .location-modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1.5rem;
                border-bottom: 1px solid var(--gray-200);
                padding-bottom: 1rem;
            }
            .location-modal-header h2 {
                margin: 0;
                font-size: 1.75rem;
                color: var(--gray-800);
                font-family: var(--font-secondary);
            }
            .location-close-modal {
                background: var(--gray-100);
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: var(--gray-600);
                transition: all 0.3s ease;
                width: 2.5rem;
                height: 2.5rem;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                line-height: 1;
                padding: 0;
                flex-shrink: 0;
            }
            .location-close-modal:hover {
                background: var(--gray-200);
                color: var(--gray-800);
                transform: scale(1.1);
            }
            .location-modal-body {
                padding: 0;
            }
            .location-details h3 {
                color: var(--gray-800);
                margin: 1.5rem 0 0.5rem 0;
                font-size: 1.1rem;
                font-weight: 600;
            }
            .location-details h3:first-child {
                margin-top: 0;
            }
            .location-details p {
                color: var(--gray-600);
                line-height: 1.6;
                margin-bottom: 1rem;
            }
            .modal-features {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                margin-bottom: 1.5rem;
            }
            .modal-actions {
                display: flex;
                gap: 1rem;
                margin-top: 2rem;
                flex-wrap: wrap;
            }
            .modal-actions button {
                flex: 1;
                min-width: 150px;
            }
            .stevens-park-actions {
                justify-content: center;
            }
            .stevens-park-actions button {
                flex: 0 1 auto;
                min-width: 200px;
            }
            .btn-green {
                background: linear-gradient(135deg, var(--sage-500), var(--sage-600));
                color: white;
                border: none;
                padding: 1rem 2rem;
                border-radius: 0.75rem;
                font-weight: 600;
                cursor: pointer;
                transition: transform 0.2s ease, box-shadow 0.2s ease;
            }
            .btn-green:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(34, 197, 94, 0.3);
            }
        `;
        document.head.appendChild(styles);
    }

    const modal = document.createElement('div');
    modal.className = 'location-modal';
    modal.innerHTML = `
        <div class="location-modal-content">
            <div class="location-modal-header">
                <h2>${location.name}</h2>
                <button class="location-close-modal" onclick="closeLocationModal()" aria-label="Close">&times;</button>
            </div>
            <div class="location-modal-body">
                <div class="location-details">
                    <h3>📍 Address</h3>
                    <p>${location.address}</p>
                    
                    <h3>ℹ️ About</h3>
                    <p>${location.description}</p>
                    
                    <h3>🕐 Hours</h3>
                    <p>${location.hours}</p>
                    
                    <h3>✨ Features</h3>
                    <div class="modal-features">
                        ${location.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                    </div>
                    
                    <div class="modal-actions ${locationId === 'senior' || locationId === 'downtown' || locationId === 'riverside' ? 'stevens-park-actions' : ''}">
                        ${locationId === 'senior' || locationId === 'downtown' || locationId === 'riverside' ? '' : `<button class="btn-primary" onclick="bookSession('${locationId}')">Book a Session</button>`}
                        <button class="${locationId === 'senior' || locationId === 'downtown' || locationId === 'riverside' ? 'btn-green' : 'btn-secondary'}" onclick="getDirections('${locationId}')">Get Directions</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    
    // Close modal when clicking outside (on the overlay, not the content)
    modal.addEventListener('click', function(e) {
        if (e.target === modal || e.target.classList.contains('location-modal')) {
            closeLocationModal();
        }
    });
    
    // Prevent clicks inside modal content from closing
    const modalContent = modal.querySelector('.location-modal-content');
    if (modalContent) {
        modalContent.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // Close modal with Escape key
    const escapeHandler = function(e) {
        if (e.key === 'Escape') {
            closeLocationModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
};

window.closeLocationModal = function() {
    const modal = document.querySelector('.location-modal');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        document.body.style.overflow = '';
        setTimeout(() => {
        modal.remove();
        }, 300);
    }
};

window.getDirections = function(locationId) {
    const locationMapsLinks = {
        senior: "https://maps.app.goo.gl/vU1MSvWuHa8qxpp59",
        downtown: "https://www.google.com/maps/search/?api=1&query=4275+Owens+Rd,+Evans,+GA+30907",
        riverside: "https://www.google.com/maps/search/?api=1&query=515+The+Pass,+Martinez,+GA+30907",
        suburban: "https://www.google.com/maps/search/?api=1&query=789+Peaceful+Plaza,+Suburbia"
    };
    
    const mapsLink = locationMapsLinks[locationId];
    if (mapsLink) {
        // Open Google Maps in a new tab
        window.open(mapsLink, '_blank');
    }
};

window.bookSession = function(locationId) {
    const notification = createNotification('📅', 'Booking Session', 'Redirecting to booking page...');
    setTimeout(() => notification.remove(), 3000);
    
    // In a real app, this would redirect to booking system
    console.log(`Booking session at: ${locationId}`);
};

/**
 * ==============================================
 * CONTACT PAGE FUNCTIONS
 * ==============================================
 */

window.submitContactForm = function(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = event.target.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        const notification = createNotification('✅', 'Message Sent!', `Thank you ${data.name}! We'll get back to you soon.`);
        setTimeout(() => notification.remove(), 4000);
        
        // Reset form
        event.target.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        window.announceToScreenReader('Contact form submitted successfully');
    }, 1500);
};

window.scrollToSection = function(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
};

window.callPhone = function() {
    const notification = createNotification('📞', 'Calling...', 'Opening phone dialer...');
    setTimeout(() => notification.remove(), 3000);
    
    // In a real app, this would initiate a phone call
    window.open('tel:+15551234567', '_self');
};

window.sendEmail = function() {
    const notification = createNotification('📧', 'Opening Email', 'Starting email composition...');
    setTimeout(() => notification.remove(), 3000);
    
    // In a real app, this would open email client
    window.open('mailto:hello@easeandbreathe.com?subject=Inquiry from Website', '_blank');
};

window.startLiveChat = function() {
    const notification = createNotification('💬', 'Live Chat', 'Connecting you with our support team...');
    setTimeout(() => notification.remove(), 3000);
    
    // In a real app, this would open live chat widget
    console.log('Starting live chat...');
};

// Removed duplicate getDirections function - using the one with locationId parameter instead

/**
 * ==============================================
 * EASTER EGGS & DELIGHTFUL INTERACTIONS
 * ==============================================
 */

// Add a special interaction for clicking the logo multiple times
let logoClickCount = 0;
document.addEventListener('DOMContentLoaded', function() {
    const logo = document.querySelector('.logo-image');
    if (logo) {
        logo.addEventListener('click', function() {
            logoClickCount++;
            
            if (logoClickCount === 5) {
                // Easter egg: Special breathing mode
                const notification = createNotification('🎉', 'Special Mode Unlocked!', 'You found the secret meditation mode!');
                setTimeout(() => notification.remove(), 4000);
                
                // Add special sparkle effect
                document.body.style.background = 'linear-gradient(135deg, #f0fdf4 0%, #e8f5e8 25%, #d1ead1 50%, #bbf7d0 75%, #86efac 100%)';
                
                setTimeout(() => {
                    document.body.style.background = '';
                }, 5000);
                
                logoClickCount = 0;
            }
        });
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Alt + B for breathing mode
    if (e.altKey && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        startBreathingMode();
    }
    
    // Alt + H for high contrast
    if (e.altKey && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        toggleHighContrast();
    }
    
    // Alt + D for dark mode
    if (e.altKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        toggleDarkMode();
    }
});

/**
 * ==============================================
 * FINAL INITIALIZATION
 * ==============================================
 */

// Add a welcome message for new visitors
function showWelcomeMessage() {
    const hasVisited = localStorage.getItem('chairYogaHasVisited');
    
    if (!hasVisited) {
        setTimeout(() => {
            const welcomeNotification = createNotification(
                '🙏', 
                'Welcome to Ease & Breathe!', 
                'Your journey to wellness starts here. Try our breathing exercises and gentle yoga poses.'
            );
            
            setTimeout(() => welcomeNotification.remove(), 6000);
            localStorage.setItem('chairYogaHasVisited', 'true');
        }, 2000);
    }
}

// Show welcome message for new visitors
document.addEventListener('DOMContentLoaded', showWelcomeMessage); 

/**
 * ==============================================
 * BEAUTIFUL DROPDOWN MENU SYSTEM
 * ==============================================
 */

function initializeDropdownMenu() {
    const menuBtn = document.getElementById('mainMenuBtn');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const menuItems = document.querySelectorAll('.menu-item');
    
    // Debug logging
    console.log('Initializing dropdown menu...');
    console.log('Menu button:', menuBtn);
    console.log('Dropdown menu:', dropdownMenu);
    console.log('Menu items:', menuItems.length);
    
    if (!menuBtn || !dropdownMenu) {
        console.warn('Dropdown menu elements not found');
        return;
    }
    
    let isMenuOpen = false;
    
    // Toggle menu on button click
    menuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        e.preventDefault();
        console.log('Menu button clicked');
        
        // Only show dropdown on larger screens
        if (window.innerWidth >= 768) {
            toggleDropdownMenu();
        } else {
            // On mobile, create overlay instead
            createMobileOverlay();
        }
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (isMenuOpen && !dropdownMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            console.log('Clicking outside menu');
            closeDropdownMenu();
        }
    });
    
    // Close menu when pressing escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && isMenuOpen) {
            console.log('Escape key pressed');
            closeDropdownMenu();
        }
    });
    
    // Handle menu item clicks
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            console.log('Menu item clicked');
            // Add a small delay to show the click animation
            setTimeout(() => {
                closeDropdownMenu();
            }, 200);
        });
    });
    
    // Handle keyboard navigation
    menuBtn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            console.log('Keyboard toggle');
            
            if (window.innerWidth >= 768) {
                toggleDropdownMenu();
            } else {
                createMobileOverlay();
            }
        }
    });
    
    // Close menu on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth < 768 && isMenuOpen) {
            closeDropdownMenu();
        }
        
        // Close mobile overlay if switching to desktop
        if (window.innerWidth >= 768) {
            closeMobileOverlay();
        }
    });
    
    function toggleDropdownMenu() {
        console.log('Toggling menu, current state:', isMenuOpen);
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            openDropdownMenu();
        } else {
            closeDropdownMenu();
        }
    }
    
    function openDropdownMenu() {
        console.log('Opening dropdown menu');
        isMenuOpen = true;
        menuBtn.classList.add('active');
        dropdownMenu.classList.add('active');
        
        // Add staggered animation to menu items
        const menuItemsInDropdown = dropdownMenu.querySelectorAll('.menu-item');
        menuItemsInDropdown.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 50);
        });
        
        // Focus first menu item for accessibility
        const firstMenuItem = dropdownMenu.querySelector('.menu-item');
        if (firstMenuItem) {
            setTimeout(() => {
                firstMenuItem.focus();
            }, 300);
        }
    }
    
    function closeDropdownMenu() {
        console.log('Closing dropdown menu');
        isMenuOpen = false;
        menuBtn.classList.remove('active');
        dropdownMenu.classList.remove('active');
        
        // Reset menu items animation
        const menuItemsInDropdown = dropdownMenu.querySelectorAll('.menu-item');
        menuItemsInDropdown.forEach(item => {
            item.style.opacity = '';
            item.style.transform = '';
        });
        
        // Return focus to menu button
        menuBtn.blur(); // Remove focus instead of setting it to avoid conflicts
    }
    
    // Initialize menu items with hidden state
    const menuItemsInit = dropdownMenu.querySelectorAll('.menu-item');
    menuItemsInit.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-10px)';
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    });
    
    console.log('Dropdown menu initialized successfully');
} 

/**
 * ==============================================
 * ADDITIONAL MENU FUNCTIONS
 * ==============================================
 */

// Emergency Contact Function
function emergencyContact() {
    const emergencyModal = document.createElement('div');
    emergencyModal.className = 'emergency-modal';
    emergencyModal.innerHTML = `
        <div class="modal-content emergency-content">
            <div class="emergency-header">
                <h2>🚨 Emergency Resources</h2>
                <button class="close-modal" onclick="closeEmergencyModal()" aria-label="Close">&times;</button>
            </div>
            <div class="emergency-body">
                <div class="emergency-section">
                    <h3>🏥 Medical Emergency</h3>
                    <p><strong>Call 911</strong> immediately for life-threatening emergencies</p>
                </div>
                <div class="emergency-section">
                    <h3>🆘 Crisis Support</h3>
                    <p><strong>988 Suicide & Crisis Lifeline:</strong> 988</p>
                    <p><strong>Crisis Text Line:</strong> Text HOME to 741741</p>
                </div>
                <div class="emergency-section">
                    <h3>📞 Our Support Team</h3>
                    <p><strong>24/7 Wellness Helpline:</strong> 1-800-BREATHE</p>
                    <p><strong>Email:</strong> emergency@easeandbreathe.com</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(emergencyModal);
    emergencyModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 4rem;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    // Style the modal content to make it bigger
    const modalContent = emergencyModal.querySelector('.emergency-content');
    modalContent.style.cssText = `
        background: white;
        border-radius: 1.5rem;
        padding: 2.5rem;
        max-width: 600px;
        width: 90%;
        max-height: 85vh;
        overflow-y: auto;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        position: relative;
    `;
    
    // Style the header
    const header = emergencyModal.querySelector('.emergency-header');
    header.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
        border-bottom: 2px solid var(--sage-200);
        padding-bottom: 1rem;
    `;
    
    header.querySelector('h2').style.cssText = `
        margin: 0;
        font-size: 1.75rem;
        color: var(--gray-800);
        font-family: var(--font-secondary);
    `;
    
    // Style the close button to make it bigger and more visible
    const closeBtn = emergencyModal.querySelector('.close-modal');
    closeBtn.style.cssText = `
        background: var(--gray-100);
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: var(--gray-600);
        transition: all 0.3s ease;
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        padding: 0;
        font-weight: 300;
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = 'var(--gray-200)';
        this.style.color = 'var(--gray-800)';
        this.style.transform = 'scale(1.1)';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'var(--gray-100)';
        this.style.color = 'var(--gray-600)';
        this.style.transform = 'scale(1)';
    });
    
    // Style the body sections
    const sections = emergencyModal.querySelectorAll('.emergency-section');
    sections.forEach(section => {
        section.style.cssText = `
            margin-bottom: 2rem;
            padding: 1.5rem;
            background: var(--sage-50);
            border-radius: 1rem;
        `;
        
        section.querySelector('h3').style.cssText = `
            margin: 0 0 1rem 0;
            font-size: 1.25rem;
            color: var(--sage-700);
            font-family: var(--font-secondary);
        `;
        
        section.querySelectorAll('p').forEach(p => {
            p.style.cssText = `
                margin: 0.75rem 0;
                color: var(--gray-700);
                line-height: 1.6;
            `;
        });
    });
    
    window.closeEmergencyModal = function() {
        if (document.body.contains(emergencyModal)) {
        document.body.removeChild(emergencyModal);
        }
    };
    
    // Close on background click
    emergencyModal.addEventListener('click', function(e) {
        if (e.target === emergencyModal) {
            closeEmergencyModal();
        }
    });
    
    // Close on Escape key
    const escapeHandler = function(e) {
        if (e.key === 'Escape') {
            closeEmergencyModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);
}


// Additional helper functions
function showCalendar() {
    alert('Personal calendar feature coming soon! For now, please check our schedule section.');
}

function showProgress() {
    alert('Progress tracking feature coming soon! Keep practicing for amazing results.');
}

function startMeditation() {
    alert('Guided meditation sessions coming soon! For now, try our breathing exercises.');
} 

// Make mobile overlay functions globally accessible
window.createMobileOverlay = createMobileOverlay;
window.closeMobileOverlay = closeMobileOverlay;

// Handle mobile back button for overlay
let mobileOverlayOpen = false;

// Listen for back button on mobile
window.addEventListener('popstate', function(event) {
    if (mobileOverlayOpen && event.state && event.state.mobileMenu) {
        closeMobileOverlay();
    }
});