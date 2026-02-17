// Register new user
function registerUser(email, password, role, stallId = null) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if email exists
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Email already registered' };
    }
    
    const newUser = {
        id: users.length + 1,
        email,
        password, // In real app, you'd hash this
        role,
        stallId,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    return { success: true, user: newUser };
}

// Login
function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Save current session
        localStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true, user };
    }
    
    return { success: false, message: 'Invalid email or password' };
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Check if logged in
function requireAuth(role = null) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    
    if (role && user.role !== role) {
        alert('Access denied');
        window.location.href = 'index.html';
        return false;
    }
    
    return user;
}

// Login form handler
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    const result = loginUser(email, password);
    
    if (result.success) {
        // Redirect based on role
        if (result.user.role === 'admin') {
            window.location.href = 'admin-dashboard.html';
        } else if (result.user.role === 'vendor') {
            window.location.href = 'vendor-dashboard.html';
        } else {
            window.location.href = 'index.html';
        }
    } else {
        alert(result.message);
    }
}