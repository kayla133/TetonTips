// 1. Map Initialization
const map = L.map('map').setView([43.79, -110.70], 10);

const baseLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

// 2. Define Layer Groups
const campgroundsLayer = L.layerGroup();
const hikesLayer = L.layerGroup();
const lodgingLayer = L.layerGroup();
const foodLayer = L.layerGroup();

// 3. Color and Layer Mapping
const config = {
    "Campground": { color: "#2ed573", layer: campgroundsLayer },
    "Hike": { color: "#ffa502", layer: hikesLayer },
    "Lodging": { color: "#1e90ff", layer: lodgingLayer },
    "Food Area": { color: "#ff4757", layer: foodLayer }
};

// 4. Data (All 24 locations)
const parkData = {
    "campgrounds": [
        { "name": "Jenny Lake Campground", "lat": 43.753, "lng": -110.723, "category": "Campground", "summary": "Tent-only site at the base of the mountains." },
        { "name": "Gros Ventre Campground", "lat": 43.616, "lng": -110.666, "category": "Campground", "summary": "Prime spot for spotting moose." },
        { "name": "Colter Bay Campground", "lat": 43.913, "lng": -110.645, "category": "Campground", "summary": "Large facility near Jackson Lake." },
        { "name": "Signal Mountain Campground", "lat": 43.841, "lng": -110.612, "category": "Campground", "summary": "Mix of standard and electric sites." },
        { "name": "Lizard Creek Campground", "lat": 44.001, "lng": -110.692, "category": "Campground", "summary": "Remote and quiet northern option." },
        { "name": "Headwaters Campground", "lat": 44.105, "lng": -110.672, "category": "Campground", "summary": "Located between Teton and Yellowstone." }
    ],
    "hikes": [
        { "name": "Cascade Canyon Trail", "lat": 43.763, "lng": -110.763, "category": "Hike", "summary": "Passes Hidden Falls and Inspiration Point." },
        { "name": "Taggart Lake Loop", "lat": 43.693, "lng": -110.731, "category": "Hike", "summary": "3-mile loop with unobstructed peak views." },
        { "name": "Paintbrush Canyon Loop", "lat": 43.784, "lng": -110.727, "category": "Hike", "summary": "Strenuous 20-mile 'epic' for experienced hikers." },
        { "name": "Death Canyon Trail", "lat": 43.661, "lng": -110.781, "category": "Hike", "summary": "Steep climb with views of Phelps Lake." },
        { "name": "Lakeshore Trail", "lat": 43.912, "lng": -110.651, "category": "Hike", "summary": "Family-friendly walk around Colter Bay." },
        { "name": "Amphitheater Lake Trail", "lat": 43.727, "lng": -110.766, "category": "Hike", "summary": "Challenging uphill climb to alpine lakes." }
    ],
    "lodging": [
        { "name": "Jackson Lake Lodge", "lat": 43.877, "lng": -110.579, "category": "Lodging", "summary": "Historic resort with 60-foot windows." },
        { "name": "Jenny Lake Lodge", "lat": 43.784, "lng": -110.727, "category": "Lodging", "summary": "Luxury retreat with rustic cabins." },
        { "name": "Signal Mountain Lodge", "lat": 43.841, "lng": -110.612, "category": "Lodging", "summary": "Only lakefront lodging on Jackson Lake." },
        { "name": "Colter Bay Cabins", "lat": 43.910, "lng": -110.640, "category": "Lodging", "summary": "Authentic log cabins near the marina." },
        { "name": "Grand Teton Climbers' Ranch", "lat": 43.702, "lng": -110.742, "category": "Lodging", "summary": "Community bunkhouse for mountaineers." },
        { "name": "Triangle X Ranch", "lat": 43.762, "lng": -110.569, "category": "Lodging", "summary": "Authentic dude ranch inside the park." }
    ],
    "food_areas": [
        { "name": "The Mural Room", "lat": 43.877, "lng": -110.580, "category": "Food Area", "summary": "Upscale dining at Jackson Lake Lodge." },
        { "name": "Trapper Grill", "lat": 43.841, "lng": -110.612, "category": "Food Area", "summary": "Famous for massive plates of nachos." },
        { "name": "Dornan's Pizza & Pasta", "lat": 43.653, "lng": -110.711, "category": "Food Area", "summary": "Rooftop deck with sunset views in Moose." },
        { "name": "Pioneer Grill", "lat": 43.877, "lng": -110.581, "category": "Food Area", "summary": "Classic 1950s-style diner." },
        { "name": "Leek's Pizzeria", "lat": 43.931, "lng": -110.642, "category": "Food Area", "summary": "Family-friendly pizza at Leek’s Marina." },
        { "name": "Ranch House", "lat": 43.908, "lng": -110.647, "category": "Food Area", "summary": "Rustic comfort food in Colter Bay." }
    ]
};

// 5. Populate Layers
Object.keys(parkData).forEach(key => {
    parkData[key].forEach(place => {
        const itemConfig = config[place.category];
        
        const marker = L.circleMarker([place.lat, place.lng], {
            radius: 10,
            fillColor: itemConfig.color,
            color: "#333",
            weight: 1,
            fillOpacity: 0.9
        }).bindPopup(`<strong>${place.name}</strong><br>${place.summary}`);

        // Add to specific category layer
        marker.addTo(itemConfig.layer);
    });
});

// 6. Add Layers to Map (Default all on)
campgroundsLayer.addTo(map);
hikesLayer.addTo(map);
lodgingLayer.addTo(map);
foodLayer.addTo(map);

// 7. Add Filter Control
const overlayMaps = {
    "<span style='color: #2ed573'> Campgrounds</span>": campgroundsLayer,
    "<span style='color: #ffa502'> Hikes</span>": hikesLayer,
    "<span style='color: #1e90ff'> Lodging</span>": lodgingLayer,
    "<span style='color: #ff4757'> Food</span>": foodLayer
};

L.control.layers(null, overlayMaps, { collapsed: false }).addTo(map);