document.addEventListener('DOMContentLoaded', () => {
    // Handle login button in header (always redirects to login.html)
    const loginBtn = document.getElementById('login-button');
    if (loginBtn) {
        loginBtn.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior
            console.log('Login button clicked from Home Page!');
            window.location.href = 'login.html'; // Redirect to login.html
        });
    }

    // Handle the main search form submission on the Home Page
    const searchForm = document.querySelector('.search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (event) => {
            // Prevent the default form submission.
            event.preventDefault(); 

            const departure = document.getElementById('departure').value;
            const destination = document.getElementById('destination').value;
            const dates = document.getElementById('dates').value;

            // Construct the URL with query parameters
            const searchUrl = `search.html?departure=${encodeURIComponent(departure)}&destination=${encodeURIComponent(destination)}&dates=${encodeURIComponent(dates)}`;

            // Redirect to the search page
            window.location.href = searchUrl;

            console.log('Search form submitted, redirecting to search.html with parameters.');
        });
    }
});