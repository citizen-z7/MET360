import L from 'leaflet';

export const getIcon = (type = 'default') => {
  return L.icon({
    iconUrl: `/icons/${type}.png`, // Public folder is root
    iconSize: [30, 40],
    iconAnchor: [15, 40],
    popupAnchor: [0, -30],
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    shadowSize: [41, 41],
    shadowAnchor: [12, 41],
  });
};
