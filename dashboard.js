// --- DOM Elements ---
const dashboardWelcome = document.getElementById('dashboard-welcome-message');
const reservationsContainer = document.getElementById('reservations-container');
const savedSearchesContainer = document.getElementById('saved-searches-container');
const preferencesContainer = document.getElementById('preferences-container');

// --- Helper Functions ---

/**
 * Fetches user data from a local JSON file.
 * @returns {Object|null} - The user data object, or null if fetching fails.
 */
const fetchUserData = async () => {
    try {
        const response = await fetch('data.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data.userData;
    } catch (error) {
        console.error('Failed to fetch user data:', error);
        return null;
    }
};

/**
 * Renders the user's reservations on the dashboard.
 * @param {Array} reservations - The array of reservation objects.
 */
const renderReservations = (reservations) => {
    if (reservations.length === 0) {
        reservationsContainer.innerHTML = '<p class="no-data-message">You have no upcoming reservations.</p>';
        return;
    }

    reservationsContainer.innerHTML = '';
    reservations.forEach(res => {
        const reservationCard = document.createElement('div');
        reservationCard.classList.add('reservation-card');
        reservationCard.innerHTML = `
            <h4>${res.details}</h4>
            <p><strong>ID:</strong> ${res.id}</p>
            <p><strong>Type:</strong> ${res.type.charAt(0).toUpperCase() + res.type.slice(1)}</p>
            <p><strong>Price:</strong> $${res.price}</p>
            <span class="status confirmed">${res.status}</span>
            <button class="view-details-btn">View Details</button>
        `;
        reservationsContainer.appendChild(reservationCard);
    });
};

/**
 * Renders the user's saved searches on the dashboard.
 * @param {Array} savedSearches - The array of saved search objects.
 */
const renderSavedSearches = (savedSearches) => {
    if (savedSearches.length === 0) {
        savedSearchesContainer.innerHTML = '<p class="no-data-message">You have no saved searches.</p>';
        return;
    }

    savedSearchesContainer.innerHTML = '';
    savedSearches.forEach(search => {
        const savedSearchCard = document.createElement('div');
        savedSearchCard.classList.add('saved-search-card');
        savedSearchCard.innerHTML = `
            <h4>${search.query}</h4>
            <p><strong>Date:</strong> ${search.date}</p>
            <button class="view-search-btn">View Results</button>
        `;
        savedSearchesContainer.appendChild(savedSearchCard);
    });
};

/**
 * Renders the user's personal preferences.
 * @param {string} preferences - The user's preference string.
 */
const renderPreferences = (preferences) => {
    preferencesContainer.innerHTML = `
        <p>${preferences}</p>
        <button class="edit-preferences-btn">Edit Preferences</button>
    `;
};


// --- Main Initialization Function ---
const initializeDashboard = async () => {
    // Check if the user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        // Redirect to login page if not authenticated
        window.location.href = 'login.html';
        return;
    }

    // Fetch and render user data
    const userData = await fetchUserData();

    if (userData) {
        dashboardWelcome.querySelector('h2').textContent = `Welcome, ${userData.name}!`;
        renderReservations(userData.currentReservations);
        renderSavedSearches(userData.savedSearches);
        renderPreferences(userData.preferences);
    } else {
        // Handle the case where user data could not be fetched
        dashboardWelcome.querySelector('h2').textContent = 'Welcome!';
        reservationsContainer.innerHTML = '<p class="no-data-message">Could not load reservations.</p>';
        savedSearchesContainer.innerHTML = '<p class="no-data-message">Could not load saved searches.</p>';
        preferencesContainer.innerHTML = '<p class="no-data-message">Could not load preferences.</p>';
    }
};

// --- Initial Load Event ---
document.addEventListener('DOMContentLoaded', initializeDashboard);