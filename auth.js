document.addEventListener('DOMContentLoaded', () => {
    const authNavItem = document.getElementById('auth-nav-item');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (authNavItem) {
        if (currentUser) {
            // User is logged in, show Logout button
            authNavItem.innerHTML = `<a href="#" id="logout-button">Logout</a>`;
            const logoutButton = document.getElementById('logout-button');
            if (logoutButton) {
                logoutButton.addEventListener('click', (event) => {
                    event.preventDefault();
                    localStorage.removeItem('currentUser');
                    alert('You have been logged out.');
                    window.location.href = 'index.html';
                });
            }
        } else {
            // User is not logged in, show Login button
            authNavItem.innerHTML = `<a href="login.html">Login</a>`;
        }
    }
});