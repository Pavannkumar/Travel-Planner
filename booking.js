document.addEventListener('DOMContentLoaded', () => {
    const bookingDetailsContainer = document.getElementById('booking-details-container');
    const errorMessage = document.getElementById('error-message');

    // Hardcoded data (same as search.js to ensure consistency)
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

    /**
     * Finds and renders the booking details based on URL parameters.
     */
    const loadBookingDetails = () => {
        const urlParams = new URLSearchParams(window.location.search);
        const bookingId = urlParams.get('id');
        const bookingType = urlParams.get('type');

        if (!bookingId || !bookingType) {
            errorMessage.style.display = 'block';
            return;
        }

        const bookingDetails = allData.searchResults.find(
            item => item.id === bookingId && item.type === bookingType
        );

        if (bookingDetails) {
            renderBookingDetails(bookingDetails);
        } else {
            errorMessage.style.display = 'block';
        }
    };

    /**
     * Renders the booking details to the page and attaches the modal listener.
     * @param {Object} details - The booking object to display.
     */
    const renderBookingDetails = (details) => {
        let detailsHtml = '';
        if (details.type === 'flight') {
            detailsHtml = `
                <div class="booking-card">
                    <h3>Flight Confirmation</h3>
                    <p><strong>Airline:</strong> ${details.airline}</p>
                    <p><strong>Route:</strong> ${details.departure} to ${details.destination}</p>
                    <p><strong>Dates:</strong> ${details.dates}</p>
                    <p><strong>Duration:</strong> ${details.duration}</p>
                    <p><strong>Price:</strong> $${details.price}</p>
                    <button class="confirm-btn">Confirm Booking</button>
                </div>
            `;
        } else if (details.type === 'hotel') {
            detailsHtml = `
                <div class="booking-card">
                    <h3>Hotel Reservation</h3>
                    <p><strong>Hotel:</strong> ${details.name}</p>
                    <p><strong>Location:</strong> ${details.location}</p>
                    <p><strong>Stars:</strong> ${'★'.repeat(details.stars)}</p>
                    <p><strong>Amenities:</strong> ${details.amenities.join(', ')}</p>
                    <p><strong>Price:</strong> $${details.price} / night</p>
                    <button class="confirm-btn">Confirm Booking</button>
                </div>
            `;
        }
        bookingDetailsContainer.innerHTML = detailsHtml;

        // NEW: Attach the event listeners for the modal popup here.
        const confirmBtn = document.querySelector('.confirm-btn');
        const modal = document.getElementById('booking-modal');
        const closeBtn = document.querySelector('.close-btn');
        const modalCloseBtn = document.querySelector('.modal-close-btn');

        if (confirmBtn && modal && closeBtn && modalCloseBtn) {
            confirmBtn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.style.display = 'block';
            });

            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });

            modalCloseBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });

            window.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        }
    };

    // Load details on page load
    loadBookingDetails();
});