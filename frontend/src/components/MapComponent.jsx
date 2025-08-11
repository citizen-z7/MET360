// src/components/MapComponent.jsx
import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const MapComponent = ({ airports = [], onMarkerClick, centerAndZoom = false }) => {
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const [isMapReady, setIsMapReady] = useState(false);

  useEffect(() => {
    if (!isMapReady) return;

    const map = L.map('map').setView([39.8283, -98.5795], 4); // Default US center
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    return () => {
      map.remove();
    };
  }, [isMapReady]);

  useEffect(() => {
    if (!mapRef.current || !Array.isArray(airports) || airports.length === 0) return;

    const map = mapRef.current;

    // Clear previous markers
    markersRef.current.forEach(({ marker }) => map.removeLayer(marker));
    markersRef.current = [];

    const bounds = [];

    airports.forEach((airport) => {
      const lat = parseFloat(airport.lat);
      const lng = parseFloat(airport.lng);

      // Skip invalid coordinates
      if (isNaN(lat) || isNaN(lng)) return;

      const coords = [lat, lng];
      bounds.push(coords);

      const name = airport.airportName || 'Unknown';
      const city = airport.city || '';
      const iconCode = airport.weatherIcon || '01d';
      const desc = airport.weatherDesc || '';

      const icon = L.divIcon({
        className: 'custom-weather-icon',
        html: `
        <div style="text-align: center;">
          <img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" style="width: 45px;" />
          <div style="color: white; font-size: 10px;">${desc}</div>
        </div>
      `,
        iconSize: [50, 60],
        iconAnchor: [25, 60],
      });

      const marker = L.marker(coords, { icon }).addTo(map);

      marker.bindPopup(`
      <strong>${name}</strong><br/>
      ${city}<br/>
      <img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" width="50" />
    `);

      marker.on('click', () => {
        if (onMarkerClick) onMarkerClick(airport);
      });

      markersRef.current.push({ marker });
    });

    if (centerAndZoom && bounds.length > 0) {
      map.fitBounds(bounds, { padding: [30, 30] });
    }
  }, [airports, centerAndZoom]);


  useEffect(() => {
    setIsMapReady(true);
  }, []);

  return <div id="map" style={{ height: '600px', width: '100%', borderRadius: '10px' }} />;
};

export default MapComponent;
