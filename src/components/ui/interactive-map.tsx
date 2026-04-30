"use client"
import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';

// We dynamically import the map components to avoid SSR issues with Leaflet
const MapContainer = dynamic(() => import('react-leaflet').then(m => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(m => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(m => m.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(m => m.Popup), { ssr: false });

// For Leaflet side-effects and types, we import it only when window is defined
let L: any;
if (typeof window !== 'undefined') {
  L = require('leaflet');
  
  // Fix for default markers
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  });
}

// Custom marker icon for New Life Fitness
const getGymIcon = () => {
  if (typeof window === 'undefined' || !L) return null;
  return new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
};

export const AdvancedMap = ({
  center = [19.0435, 72.8665], // Sion, Mumbai
  zoom = 15,
  className = '',
  style = { height: '100%', width: '100%' }
}: {
  center?: [number, number];
  zoom?: number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div className="bg-white/5 animate-pulse rounded-3xl" style={style} />;

  const gymIcon = getGymIcon();

  return (
    <div className={cn("rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative", className)} style={style}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%', background: '#0a0a0a' }}
        scrollWheelZoom={false}
      >
        {/* Dark Mode Tile Layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {gymIcon && (
          <Marker position={center} icon={gymIcon}>
            <Popup>
              <div className="font-sans p-2">
                <h3 className="font-bold text-black">New Life Fitness Club</h3>
                <p className="text-xs text-gray-600">Hubtown Vedant, Sion</p>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>
      
      {/* Overlay Glow */}
      <div className="absolute inset-0 pointer-events-none border-[10px] border-black/20 rounded-3xl z-[1000]" />
    </div>
  );
};

// Helper for Tailwind classes
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
