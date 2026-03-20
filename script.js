// Initialize the map centered on Grand Teton National Park
const map = L.map('map').setView([43.7904, -110.6818], 10);

// Add the base map layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Data for 24 locations
const locations = [
    // --- CAMPING (Blue) ---
    { name: "Jenny Lake Campground", cat: "Campground", lat: 43.7524, lng: -110.7203, desc: "Tent-only, near the base of the Tetons." },
    { name: "Gros Ventre Campground", cat: "Campground", lat: 43.6210, lng: -110.6500, desc: "Famous for moose sightings along the river." },
    { name: "Colter Bay Campground", cat: "Campground", lat: 43.9030, lng: -110.6380, desc: "Large site with full amenities near Jackson Lake." },
    { name: "Signal Mountain Campground", cat: "Campground", lat: 43.8415, lng: -110.6150, desc: "Great lake views and central access." },
    { name: "Lizard Creek Campground", cat: "Campground", lat: 43.9870, lng: -110.6850, desc: "Remote and quiet northern site." },
    { name: "Headwaters Campground", cat: "Campground", lat: 44.1030, lng: -110.6680, desc: "Between the Tetons and Yellowstone." },

    // --- HIKES (Green) ---
    { name: "Cascade Canyon Trail", cat: "Hike", lat: 43.7650, lng: -110.7450, desc: "Dramatic glacial canyon with peak views." },
    { name: "Taggart Lake Loop", cat: "Hike", lat: 43.6933, lng: -110.7310, desc: "Easy loop with stunning lake reflections." },
    { name: "Paintbrush Canyon", cat: "Hike", lat: 43.7950, lng: -110.7400, desc: "Strenuous loop crossing the High Divide." },
    { name: "Death Canyon", cat: "Hike", lat: 43.6550, lng: -110.7800, desc: "Steep climb to a massive lake overlook." },
    { name: "Lakeshore Trail", cat: "Hike", lat: 43.9050, lng: -110.6400, desc: "Flat, scenic walk around Colter Bay." },
    { name: "Amphitheater Lake", cat: "Hike", lat: 43.7330, lng: -110.7600, desc: "High alpine lake tucked under the peaks." },

    // --- LODGING (Red) ---
    { name: "Jackson Lake Lodge", cat: "Lodging", lat: 43.8770, lng: -110.5780, desc: "Historic resort with massive view windows." },
    { name: "Jenny Lake Lodge", cat: "Lodging", lat: 43.7650, lng: -110.7250, desc: "Luxury cabins with a rustic-chic feel." },
    { name: "Signal Mountain Lodge", cat: "Lodging", lat: 43.8410, lng: -110.6120, desc: "The only beachfront lodging in the park." },
    { name: "Colter Bay Cabins", cat: "Lodging", lat: 43.9040, lng: -110.6420, desc: "Authentic log cabins in a wooded setting." },
    { name: "Triangle X Ranch", cat: "Lodging", lat: 43.7680, lng: -110.5650, desc: "Traditional western dude ranch experience." },
    { name: "Climbers' Ranch", cat: "Lodging", lat: 43.7150, lng: -110.7350, desc: "Budget bunks for mountaineers." },

    // --- FOOD (Yellow) ---
    { name: "The Mural Room", cat: "Food Area", lat: 43.8775, lng: -110.5785, desc: "Fine dining with floor-to-ceiling vistas." },
    { name: "Trapper Grill", cat: "Food Area", lat: 43.8405, lng: -110.6115, desc: "Best nachos and casual lakefront vibes." },
    { name: "Dornan's Pizza", cat: "Food Area", lat: 43.6534, lng: -110.7123, desc: "Famous rooftop deck overlooking the Snake River." },
    { name: "Pioneer Grill", cat: "Food Area", lat: 43.8765, lng: -110.5775, desc: "Classic 50s-style diner counter." },
    { name: "Leek's Pizzeria", cat: "Food Area", lat: 43.9220, lng: -110.6430, desc: "Great pizza right on the marina." },
    { name: "Ranch House", cat: "Food Area", lat: 43.9025, lng: -110.6395, desc: "Hearty breakfast and comfort food." }
];

// Color mapping function
function getMarkerColor(category) {
    if (category === "Hike") return "green";
    if (category === "Food Area") return "yellow";
    if (category === "Campground") return "blue";
    if (category === "Lodging") return "red";
    return "black";
}

// Loop through locations and add markers
locations.forEach(place => {
    L.circleMarker([place.lat, place.lng], {
        radius: 8,
        fillColor: getMarkerColor(place.cat),
        color: "#000",
        weight: 1,
        opacity: 1,
        fillOpacity: 0.8
    })
    .addTo(map)
    .bindPopup(`<b>${place.name}</b><br><i>${place.cat}</i><br>${place.desc}`);
});