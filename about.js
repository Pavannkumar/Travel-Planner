document.addEventListener('DOMContentLoaded', () => {
    // Get the login button element (reused from header)
    const loginBtn = document.getElementById('login-button');

    // Handle login button click (reused from other pages)
    if (loginBtn) {
        loginBtn.addEventListener('click', (event) => {
            event.preventDefault();
            console.log('Login button clicked from About Page!');
            alert('Login functionality will be implemented later.');
        });
    }

    // No specific dynamic content or complex interactions needed for a basic About page.
    // Additional JavaScript could be added here for animations, lazy loading, etc., if desired.
});