// --- DOM Elements ---
const searchForm = document.getElementById('detailed-search-form');
const departureSelect = document.getElementById('departure');
const destinationSelect = document.getElementById('destination');
const datesInput = document.getElementById('dates');
const passengersInput = document.getElementById('passengers');
const radiusInput = document.getElementById('radius');
const searchSubmitBtn = document.getElementById('search-submit-btn');
const resultsContainer = document.getElementById('results-container');
const loadingIndicator = document.getElementById('loading-spinner');
const noResultsMessage = document.getElementById('no-results');

// --- In-line Data to bypass fetch security restrictions ---
const allData = {
    "searchResults": [
        {
            "type": "flight",
            "id": "F001",
            "airline": "Airline Express",
            "departure": "London Heathrow (LHR)",
            "destination": "Paris Charles de Gaulle (CDG)",
            "price": 150,
            "dates": "2024-10-15 to 2024-10-20",
            "duration": "1h 20m",
            "isDirect": true
        },
        {
            "type": "hotel",
            "id": "H001",
            "name": "Hotel Grand Paris",
            "location": "Paris, France",
            "price": 120,
            "stars": 4,
            "amenities": ["Wi-Fi", "Breakfast", "Pool"]
        },
        {
            "type": "flight",
            "id": "F002",
            "airline": "Budget Air",
            "departure": "London Gatwick (LGW)",
            "destination": "Paris Orly (ORY)",
            "price": 95,
            "dates": "2024-10-15 to 2024-10-20",
            "duration": "1h 30m",
            "isDirect": true
        },
        {
            "type": "hotel",
            "id": "H002",
            "name": "The Parisian Lodge",
            "location": "Paris, France",
            "price": 180,
            "stars": 5,
            "amenities": ["Wi-Fi", "Breakfast", "Gym", "Spa"]
        },
        {
            "type": "flight",
            "id": "F003",
            "airline": "Fly USA",
            "departure": "New York (JFK)",
            "destination": "Los Angeles (LAX)",
            "price": 320,
            "dates": "2024-11-01 to 2024-11-08",
            "duration": "5h 45m",
            "isDirect": true
        },
        {
            "type": "hotel",
            "id": "H003",
            "name": "Cityscape Hotel",
            "location": "Los Angeles, USA",
            "price": 250,
            "stars": 4,
            "amenities": ["Wi-Fi", "Pool", "Rooftop Bar"]
        },
        {
            "type": "flight",
            "id": "F004",
            "airline": "Pacific Express",
            "departure": "Sydney (SYD)",
            "destination": "Auckland (AKL)",
            "price": 280,
            "dates": "2024-12-10 to 2024-12-20",
            "duration": "3h 10m",
            "isDirect": true
        },
        {
            "type": "hotel",
            "id": "H004",
            "name": "Harbor View Inn",
            "location": "Auckland, New Zealand",
            "price": 190,
            "stars": 3,
            "amenities": ["Wi-Fi", "Free Parking"]
        },
        {
            "type": "flight",
            "id": "F005",
            "airline": "EuroConnect",
            "departure": "Berlin (BER)",
            "destination": "Rome (FCO)",
            "price": 110,
            "dates": "2024-11-25 to 2024-11-30",
            "duration": "2h 5m",
            "isDirect": true
        },
        {
            "type": "hotel",
            "id": "H005",
            "name": "Colosseum Stay",
            "location": "Rome, Italy",
            "price": 130,
            "stars": 4,
            "amenities": ["Wi-Fi", "Breakfast"]
        },
        {
            "type": "flight",
            "id": "F006",
            "airline": "Asian Wings",
            "departure": "Tokyo (HND)",
            "destination": "Seoul (ICN)",
            "price": 210,
            "dates": "2025-01-05 to 2025-01-12",
            "duration": "2h 30m",
            "isDirect": true
        },
        {
            "type": "hotel",
            "id": "H006",
            "name": "Seoul Tower Hotel",
            "location": "Seoul, South Korea",
            "price": 160,
            "stars": 5,
            "amenities": ["Wi-Fi", "Spa", "Restaurant"]
        },
        {
            "type": "flight",
            "id": "F007",
            "airline": "South America Air",
            "departure": "Rio de Janeiro (GIG)",
            "destination": "Buenos Aires (EZE)",
            "price": 240,
            "dates": "2024-11-18 to 2024-11-24",
            "duration": "2h 50m",
            "isDirect": true
        },
        {
            "type": "hotel",
            "id": "H007",
            "name": "Tango Hotel",
            "location": "Buenos Aires, Argentina",
            "price": 110,
            "stars": 3,
            "amenities": ["Wi-Fi", "Breakfast"]
        },
        {
            "type": "flight",
            "id": "F008",
            "airline": "Canada Express",
            "departure": "Vancouver (YVR)",
            "destination": "Toronto (YYZ)",
            "price": 290,
            "dates": "2024-12-05 to 2024-12-12",
            "duration": "4h 15m",
            "isDirect": true
        },
        {
            "type": "hotel",
            "id": "H008",
            "name": "Maple Leaf Inn",
            "location": "Toronto, Canada",
            "price": 170,
            "stars": 4,
            "amenities": ["Wi-Fi", "Pet-friendly", "Breakfast"]
        },
        {
            "type": "flight",
            "id": "F009",
            "airline": "Middle East Air",
            "departure": "Dubai (DXB)",
            "destination": "Cairo (CAI)",
            "price": 270,
            "dates": "2025-01-10 to 2025-01-17",
            "duration": "3h 50m",
            "isDirect": true
        },
        {
            "type": "hotel",
            "id": "H009",
            "name": "Pyramid View Resort",
            "location": "Cairo, Egypt",
            "price": 220,
            "stars": 5,
            "amenities": ["Wi-Fi", "Pool", "Restaurant", "Airport Shuttle"]
        },
        {
            "type": "flight",
            "id": "F010",
            "airline": "Scandinavian Air",
            "departure": "Oslo (OSL)",
            "destination": "Copenhagen (CPH)",
            "price": 85,
            "dates": "2024-10-28 to 2024-11-03",
            "duration": "1h 10m",
            "isDirect": true
        }
    ]
};

// --- Helper Functions ---

/**
 * Parses URL parameters to pre-fill the search form.
 */
const parseQueryParams = () => {
    const params = new URLSearchParams(window.location.search);
    const departure = params.get('departure') || '';
    const destination = params.get('destination') || '';

    if (departure) {
        departureSelect.value = departure;
    }
    if (destination) {
        destinationSelect.value = destination;
    }
    
    datesInput.value = params.get('dates') || '';
    passengersInput.value = params.get('passengers') || '';
};

/**
 * Renders the search results to the page.
 * @param {Array} results - The array of search results to display.
 */
const renderResults = (results) => {
    resultsContainer.innerHTML = '';
    if (results.length === 0) {
        noResultsMessage.style.display = 'block';
        return;
    }
    noResultsMessage.style.display = 'none';

    results.forEach(item => {
        const resultCard = document.createElement('div');
        resultCard.classList.add('result-card');

        let cardContent = '';
        if (item.type === 'flight') {
            cardContent = `
                <h3>${item.airline}</h3>
                <p><strong>Flight:</strong> ${item.departure} to ${item.destination}</p>
                <p><strong>Dates:</strong> ${item.dates}</p>
                <p><strong>Duration:</strong> ${item.duration}</p>
                <p><strong>Price:</strong> $${item.price}</p>
            `;
        } else if (item.type === 'hotel') {
            cardContent = `
                <h3>${item.name}</h3>
                <p><strong>Location:</strong> ${item.location}</p>
                <p><strong>Stars:</strong> ${'★'.repeat(item.stars)}</p>
                <p><strong>Price:</strong> $${item.price} / night</p>
                <p><strong>Amenities:</strong> ${item.amenities.join(', ')}</p>
            `;
        }

        resultCard.innerHTML = cardContent;

        const bookBtn = document.createElement('button');
        bookBtn.classList.add('book-btn');
        bookBtn.textContent = 'Book Now';
        bookBtn.onclick = () => {
            window.location.href = `booking.html?id=${item.id}&type=${item.type}`;
        };
        resultCard.appendChild(bookBtn);

        resultsContainer.appendChild(resultCard);
    });
};

/**
 * Populates the departure and destination dropdowns with unique locations from the hardcoded data.
 */
const populateDropdownsFromData = () => {
    const departures = new Set();
    const destinations = new Set();

    allData.searchResults.forEach(item => {
        if (item.type === 'flight') {
            departures.add(item.departure);
            destinations.add(item.destination);
        }
    });

    // Clear existing options before populating, except the 'Any' option
    departureSelect.innerHTML = '<option value="">Any</option>';
    destinationSelect.innerHTML = '<option value="">Any</option>';

    // Populate departure dropdown
    departures.forEach(location => {
        const option = document.createElement('option');
        option.value = location;
        option.textContent = location;
        departureSelect.appendChild(option);
    });

    // Populate destination dropdown
    destinations.forEach(location => {
        const option = document.createElement('option');
        option.value = location;
        option.textContent = location;
        destinationSelect.appendChild(option);
    });

    parseQueryParams();
};

/**
 * Simulates fetching search results from the in-line data and filters them.
 */
const fetchSearchResults = (departure, destination) => {
    loadingIndicator.style.display = 'block';
    resultsContainer.innerHTML = '';
    noResultsMessage.style.display = 'none';

    console.log('Fetching search results with:', { departure, destination });

    // Simulate a network delay
    setTimeout(() => {
        let filteredResults = allData.searchResults.filter(result => {
            const matchesDeparture = !departure || (result.departure && result.departure.toLowerCase().includes(departure.toLowerCase()));
            const matchesDestination = !destination || (result.destination && result.destination.toLowerCase().includes(destination.toLowerCase())) || (result.location && result.location.toLowerCase().includes(destination.toLowerCase()));
            return matchesDeparture && matchesDestination;
        });

        loadingIndicator.style.display = 'none';
        
        // This is a more explicit check and render call
        if (filteredResults.length > 0) {
            renderResults(filteredResults);
        } else {
            noResultsMessage.style.display = 'block';
        }
    }, 1500);
};

// --- Event Listeners and Initial Load ---
document.addEventListener('DOMContentLoaded', () => {
    // Populate dropdowns from the hardcoded data
    populateDropdownsFromData();
});

searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const departure = departureSelect.value;
    const destination = destinationSelect.value;

    fetchSearchResults(departure, destination);
});