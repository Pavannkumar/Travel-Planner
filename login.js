document.addEventListener('DOMContentLoaded', () => {
    const loginTab = document.getElementById('login-tab');
    const signupTab = document.getElementById('signup-tab');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const switchToSignupLink = document.getElementById('switch-to-signup');
    const switchToLoginLink = document.getElementById('switch-to-login');
    const loginHeaderBtn = document.getElementById('login-button');

    const showForm = (formToShow) => {
        if (formToShow === 'login') {
            loginForm.classList.remove('hidden');
            signupForm.classList.add('hidden');
            loginTab.classList.add('active');
            signupTab.classList.remove('active');
        } else {
            signupForm.classList.remove('hidden');
            loginForm.classList.add('hidden');
            signupTab.classList.add('active');
            loginTab.classList.remove('active');
        }
    };

    if (loginTab) {
        loginTab.addEventListener('click', () => showForm('login'));
    }
    if (signupTab) {
        signupTab.addEventListener('click', () => showForm('signup'));
    }
    if (switchToSignupLink) {
        switchToSignupLink.addEventListener('click', (event) => {
            event.preventDefault();
            showForm('signup');
        });
    }
    if (switchToLoginLink) {
        switchToLoginLink.addEventListener('click', (event) => {
            event.preventDefault();
            showForm('login');
        });
    }
    if (loginHeaderBtn) {
        loginHeaderBtn.addEventListener('click', (event) => {
            if (window.location.pathname.endsWith('login.html')) {
                event.preventDefault();
                showForm('login');
            } else {
                window.location.href = 'login.html';
            }
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            const storedUsers = JSON.parse(localStorage.getItem('users')) || [];
            const user = storedUsers.find(u => u.email === email && u.password === password);

            if (user) {
                localStorage.setItem('currentUser', JSON.stringify({ name: user.name, email: user.email }));
                alert(`Welcome back, ${user.name}! Redirecting to your dashboard.`);
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid email or password.');
            }
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('signup-confirm-password').value;

            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }

            let storedUsers = JSON.parse(localStorage.getItem('users')) || [];
            const userExists = storedUsers.some(u => u.email === email);

            if (userExists) {
                alert('An account with this email already exists.');
            } else {
                const newUser = { name, email, password, bookings: [] };
                storedUsers.push(newUser);
                localStorage.setItem('users', JSON.stringify(storedUsers));
                alert('Signup successful! Please log in with your new account.');
                showForm('login');
            }
        });
    }
});