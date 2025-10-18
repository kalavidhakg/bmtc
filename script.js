// script.js

const busRoutes = [
    { number: '290E', start: 'Shivaji Nagar', end: 'Yelahanka', stops: 'RT Nagar, Hebbal, Yelahanka Satellite Town', duration: 75, frequency: 'Every 20 min' },
    { number: '500D', start: 'Hebbal', end: 'Silk Board', stops: 'K R Puram, Marathahalli Bridge, HSR Layout, Agara', duration: 120, frequency: 'Every 15 min' },
    { number: '507-DY', start: 'Yelahanka Old Town', end: 'KR Puram Government Hospital', stops: 'Yelahanka N.E.S. Office, Hebbal, Hennur Cross, Tin Factory', duration: 90, frequency: 'Every 40 min' },
    { number: '317', start: 'Hoskote', end: 'KR Market', stops: 'Whitefield, Varthur, Marathahalli, Domlur, Majestic', duration: 150, frequency: 'Every 30 min' },
    { number: '317K', start: 'Hoskote', end: 'Kempegowda Bus Station', stops: 'Whitefield, Hoodi, Marathahalli, HAL, Domlur, Majestic', duration: 160, frequency: 'Every 45 min' },
    { number: '500-BA', start: 'Yeshwanthapura TTMC', end: 'Marathahalli Bridge', stops: 'Ganga Nagar, Hebbal, KR Puram, Mahadevapura, Kadugodi', duration: 130, frequency: 'Every 25 min' },
    { number: '285-MC', start: 'Yelahanka N.E.S. Office', end: 'Doddaballapura Old Bus Stand', stops: 'Yelahanka Old Town, Rajanukunte, Mehkri Circle', duration: 100, frequency: 'Every 60 min' },
    { number: '285', start: 'Majestic (Kempegowda Bus Station)', end: 'Doddaballapur', stops: 'Hebbal, Yelahanka, Rajanukunte', duration: 110, frequency: 'Every 30 min' },
    { number: '401C', start: 'Yelahanka Old Town', end: 'Laggere New Bus Stand', stops: 'Hebbal, Yeshwanthpur, Peenya, T Dasarahalli', duration: 95, frequency: 'Every 20 min' },
    { number: '300-H', start: 'Kempegowda Bus Station', end: 'KR Puram Government Hospital', stops: 'Shivaji Nagar, Domlur, Indiranagar, Tin Factory', duration: 85, frequency: 'Every 15 min' },
    { number: '305NT', start: 'Tin Factory', end: 'Kattigenahalli Gate (near Malur)', stops: 'K R Puram, Varthur Kodi, Hoskote', duration: 70, frequency: 'Every 50 min' },
    { number: 'V-500CA', start: 'Banashankari TTMC', end: 'Hebbal', stops: 'Silk Board, Marathahalli, K R Puram, Kasturi Nagar', duration: 150, frequency: 'Every 20 min (Volvo)' },
    { number: 'K-1', start: 'Kempegowda Bus Station (Majestic)', end: 'Kengeri TTMC', stops: 'Mysore Road Satellite BS, Satellite Bus Stand, Nagarbhavi', duration: 60, frequency: 'Every 10 min' },
    { number: '201R', start: 'Banashankari', end: 'HSR Layout', stops: 'Jayanagar, Koramangala, BTM Layout', duration: 70, frequency: 'Every 15 min' },
    { number: '365', start: 'Kempegowda Bus Station', end: 'Bannerghatta National Park', stops: 'Shanti Nagar, Dairy Circle, Jayadeva Hospital', duration: 105, frequency: 'Every 40 min' },
    { number: '600', start: 'Yeshwanthpur TTMC', end: 'Electronic City', stops: 'Hebbal, KR Puram, Marathahalli, Silk Board, Attibele', duration: 180, frequency: 'Every 25 min' },
    { number: '410', start: 'Majestic', end: 'Whitefield', stops: 'Shivaji Nagar, K R Puram, ITPL, Graphite India', duration: 125, frequency: 'Every 30 min' },
    { number: '215AA', start: 'Majestic', end: 'Electronic City Phase 2', stops: 'Silk Board, Infosys, Wipro, Phase 1', duration: 140, frequency: 'Every 20 min' },
    { number: '500K', start: 'Hebbal', end: 'Kengeri Satellite Town', stops: 'Tin Factory, Marathahalli, Silk Board, Banashankari', duration: 160, frequency: 'Every 35 min' },
    { number: 'MBS-9', start: 'Kempegowda International Airport', end: 'Majestic', stops: 'Hebbal, Mekhri Circle, Ganganagar', duration: 90, frequency: 'Every 45 min (Vayu Vajra)' },
    { number: '411G', start: 'Whitefield', end: 'KR Market', stops: 'ITPL, K R Puram, Indiranagar, Domlur, Majestic', duration: 130, frequency: 'Every 30 min' },
    { number: '340E', start: 'KR Puram', end: 'Chandapura Circle', stops: 'Sarjapur Road, Wipro, Electronic City', duration: 90, frequency: 'Every 50 min' },
    { number: '600F', start: 'Banashankari', end: 'Yelahanka New Town', stops: 'Silk Board, Marathahalli, Hebbal, Kogilu Cross', duration: 170, frequency: 'Every 40 min' },
    { number: 'V-335E', start: 'Kempegowda Bus Station', end: 'ITPL', stops: 'Shivaji Nagar, Domlur, Marathahalli Bridge, Whitefield', duration: 120, frequency: 'Every 15 min (Volvo)' },
    { number: '410A', start: 'KR Puram', end: 'Kadugodi', stops: 'Hoodi, ITPL, Whitefield Post Office', duration: 60, frequency: 'Every 10 min' },
    { number: '500E', start: 'Hebbal', end: 'Silk Board', stops: 'K R Puram, Marathahalli Bridge, Bellandur', duration: 110, frequency: 'Every 20 min' },
    { number: '92', start: 'Majestic', end: 'Peenya Industrial Area', stops: 'Yeshwanthpur, Jalahalli Cross', duration: 60, frequency: 'Every 15 min' },
    { number: '215V', start: 'Majestic', end: 'Jigani', stops: 'Bannerghatta Road, Electronic City, Anekal', duration: 180, frequency: 'Every 60 min' },
    { number: '96A', start: 'Yeshwanthpur TTMC', end: 'Nayandahalli', stops: 'Goraguntepalya, Magadi Road Toll Gate', duration: 50, frequency: 'Every 25 min' },
    { number: '600D', start: 'Kengeri TTMC', end: 'Hennur Bande', stops: 'BHEL, Mysore Road, Silk Board, K R Puram', duration: 150, frequency: 'Every 35 min' }
];

// Function to render the routes array to the HTML container
function renderRoutes(routes) {
    const container = document.getElementById('resultsContainer');
    container.innerHTML = ''; // Clear previous results
    
    if (routes.length === 0) {
        container.innerHTML = '<p class="no-results">No routes found matching your search.</p>';
        return;
    }

    routes.forEach(route => {
        const card = document.createElement('div');
        card.className = 'route-card';
        card.innerHTML = `
            <div class="route-number">${route.number}</div>
            <strong>Route:</strong> ${route.start} &rarr; ${route.end}
            <br>
            <strong>Key Stops:</strong> ${route.stops}
            <br>
            <strong>Duration:</strong> ${route.duration} min | <strong>Frequency:</strong> ${route.frequency}
        `;
        container.appendChild(card);
    });
}


// Function that filters the data array and calls renderRoutes
function filterRoutes() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    
    // Filters the busRoutes array based on the search input
    const filteredRoutes = busRoutes.filter(route => {
        // Concatenate all searchable fields into one string
        const routeText = `${route.number} ${route.start} ${route.end} ${route.stops}`.toLowerCase();
        
        // Checks if the route contains the search input
        return routeText.includes(input);
    });

    renderRoutes(filteredRoutes);
}

// Initial call to display all routes on page load
document.addEventListener('DOMContentLoaded', () => {
    renderRoutes(busRoutes);
});