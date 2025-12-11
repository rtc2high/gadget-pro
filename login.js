// Toggle between login and signup forms
function toggleForm(event) {
    event.preventDefault();
    
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    loginForm.classList.toggle('hidden');
    signupForm.classList.toggle('hidden');
}

// Check URL hash to determine which form to show
window.addEventListener('load', function() {
    if (window.location.hash === '#signup') {
        toggleForm({ preventDefault: () => {} });
    }
});

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Simple validation
    if (email && password) {
        // Store user info in localStorage (optional)
        localStorage.setItem('currentUser', JSON.stringify({
            email: email,
            loginTime: new Date().toLocaleString()
        }));
        
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        alert('Please fill in all fields');
    }
}

// Handle signup form submission
function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    
    // Check if passwords match
    if (password !== confirm) {
        alert('Passwords do not match');
        return;
    }
    
    // Simple validation
    if (name && email && password) {
        // Store user info in localStorage
        localStorage.setItem('currentUser', JSON.stringify({
            name: name,
            email: email,
            signupTime: new Date().toLocaleString()
        }));
        
        alert('Account created successfully! Redirecting to dashboard...');
        
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        alert('Please fill in all fields');
    }
}