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

const MapComponent = ({ airports, onMarkerClick }) => {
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
    if (!mapRef.current || !airports || airports.length === 0) return;

    const map = mapRef.current;

    // Remove existing markers
    markersRef.current.forEach(({ marker }) => map.removeLayer(marker));
    markersRef.current = [];

    const bounds = [];

    airports.forEach((airport) => {
      const { lat, lng, airportName, weatherIcon, city } = airport;
      const coords = [parseFloat(lat), parseFloat(lng)];

      const icon = L.icon({
        iconUrl: `https://openweathermap.org/img/wn/${weatherIcon}@2x.png`,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
      });

      const marker = L.marker(coords, { icon }).addTo(map);

      marker.bindPopup(`
        <strong>${airportName}</strong><br/>
        ${city}<br/>
        <img src="https://openweathermap.org/img/wn/${weatherIcon}@2x.png" width="50" />
      `);

      marker.on('click', () => {
        if (onMarkerClick) onMarkerClick(airport);
      });

      markersRef.current.push({ marker });
      bounds.push(coords);
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [30, 30] });
    }
  }, [airports, onMarkerClick]);

  useEffect(() => {
    setIsMapReady(true);
  }, []);

  return <div id="map" style={{ height: '600px', width: '100%', borderRadius: '10px' }} />;
};

export default MapComponent;
