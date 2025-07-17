import airports from './airports.js';

const map = L.map('map').setView([39.8283, -98.5795], 4);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

airports.forEach(airport => {
  const [lat, lng] = airport.latlng.split(',').map(Number);
  const marker = L.marker([lat, lng]).addTo(map);
  marker.bindPopup(`<b>${airport.name}</b><br>${airport.city}, ${airport.state}`);
});
