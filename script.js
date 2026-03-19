// ==================== SAMPLE DATA ====================
// Replace with processed Kaggle dataset (via Python/CSV API)

const weatherData = {
    labels: ["Clear", "Rain", "Fog", "Snow"],
    values: [5000, 3200, 1500, 900]
};

const timeData = {
    labels: ["Morning", "Afternoon", "Evening", "Night"],
    values: [2000, 4000, 3500, 1200]
};

const roadData = {
    labels: ["Dry", "Wet", "Icy"],
    values: [6000, 3000, 800]
};

// ==================== CHARTS ====================

// Weather Chart
new Chart(document.getElementById("weatherChart"), {
    type: "bar",
    data: {
        labels: weatherData.labels,
        datasets: [{
            label: "Accidents",
            data: weatherData.values
        }]
    }
});

// Time Chart
new Chart(document.getElementById("timeChart"), {
    type: "pie",
    data: {
        labels: timeData.labels,
        datasets: [{
            data: timeData.values
        }]
    }
});

// Road Chart
new Chart(document.getElementById("roadChart"), {
    type: "doughnut",
    data: {
        labels: roadData.labels,
        datasets: [{
            data: roadData.values
        }]
    }
});

// ==================== MAP ====================

// Initialize map
const map = L.map('map').setView([37.7749, -122.4194], 5);

// Tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

// Sample accident hotspots
const accidents = [
    [34.0522, -118.2437],
    [40.7128, -74.0060],
    [41.8781, -87.6298],
    [29.7604, -95.3698]
];

// Add markers
accidents.forEach(coord => {
    L.circleMarker(coord, {
        radius: 6
    }).addTo(map)
      .bindPopup("Accident Hotspot");
});