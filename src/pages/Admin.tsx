import React, { useEffect, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Admin = () => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mapRef.current && !mapRef.current.innerHTML) {
      const map = L.map(mapRef.current).setView([5.9980, 80.3700], 12);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
      L.marker([6.0020, 80.3710]).addTo(map).bindPopup('අහංගම ගොවිජන සේවා මධ්‍යස්ථානය');
    }
  }, []);

  const data = {
    labels: ['Blast', 'Brown Spot', 'Sheath Blight', 'Healthy'],
    datasets: [{
      label: 'වාර්තා වූ රෝග',
      data: [120, 90, 40, 200],
      backgroundColor: ['#ef4444', '#f97316', '#eab308', '#22c55e'],
    }],
  };

  return (
    <div style={{ padding: '30px', backgroundColor: '#f0fdf4', minHeight: '100vh' }}>
      <h1 style={{ color: '#166534', textAlign: 'center' }}>පරිපාලක පුවරුව</h1>
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '15px', marginBottom: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <Bar data={data} />
      </div>
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h3 style={{ textAlign: 'center' }}>රෝග ව්‍යාප්ති සිතියම</h3>
        <div ref={mapRef} style={{ height: '350px', borderRadius: '10px' }}></div>
      </div>
    </div>
  );
};

export default Admin;