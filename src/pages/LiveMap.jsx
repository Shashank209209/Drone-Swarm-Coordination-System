import React, { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet';
import L from 'leaflet';
import { useSwarmStore } from '../store/useSwarmStore';
import { Battery, Navigation, Activity } from 'lucide-react';

// Custom drone icons
const createDroneIcon = (color) => L.divIcon({
  className: 'custom-drone-icon',
  html: `<div style="
    width: 20px; 
    height: 20px; 
    background-color: ${color}; 
    border-radius: 50%; 
    border: 2px solid white;
    box-shadow: 0 0 10px ${color};
  "></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
  popupAnchor: [0, -10]
});

const icons = {
  active: createDroneIcon('#39ff14'),
  idle: createDroneIcon('#00d4ff'),
  critical: createDroneIcon('#ffcf00'),
  offline: createDroneIcon('#ff3b3b'),
  rtl: createDroneIcon('#9d4edd'), // purple color for RTL
};

export default function LiveMap() {
  const { drones, activeMission } = useSwarmStore();

  const center = [12.9640, 77.7135]; // AECS Layout Block A, Bengaluru

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-orbitron text-white">Live Swarm Tracker</h2>
          <p className="text-gray-400 text-sm mt-1">REAL-TIME GPS TELEMETRY LINK</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-swarm-green shadow-[0_0_5px_#39ff14]"></div>
            <span className="text-xs text-gray-400">ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-swarm-yellow shadow-[0_0_5px_#ffcf00]"></div>
            <span className="text-xs text-gray-400">CRITICAL</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-swarm-purple shadow-[0_0_5px_#9d4edd]"></div>
            <span className="text-xs text-gray-400">RTL</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-swarm-red shadow-[0_0_5px_#ff3b3b]"></div>
            <span className="text-xs text-gray-400">OFFLINE</span>
          </div>
        </div>
      </div>

      <div className="glass-panel hud-border flex-1 relative overflow-hidden p-1 z-0">
        <div className="absolute inset-0 pointer-events-none z-10 box-border border-4 border-swarm-blue/10"></div>
        {/* Radar scanning line overlay */}
        <div className="absolute top-1/2 left-1/2 w-[200%] h-1 bg-gradient-to-r from-transparent via-swarm-blue/50 to-transparent -translate-y-1/2 pointer-events-none z-10 opacity-30 origin-left" style={{ animation: 'radar 4s linear infinite' }}></div>
        
        <MapContainer 
          center={center} 
          zoom={14} 
          className="w-full h-full bg-swarm-panel"
          zoomControl={false}
        >
          {/* Dark map tiles (CartoDB Dark Matter) */}
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />

          {/* Active Mission Zones */}
          {activeMission && (
            <Circle 
              center={activeMission.zoneCenter || center} 
              radius={activeMission.radius || 1500} 
              pathOptions={{ color: '#00d4ff', fillColor: '#00d4ff', fillOpacity: 0.1, dashArray: '5, 10' }} 
            />
          )}

          {/* Drone Markers and Trails */}
          {drones.map(drone => (
            <React.Fragment key={drone.id}>
              {drone.history.length > 1 && (
                <Polyline 
                  positions={drone.history.map(pos => [pos.lat, pos.lng])} 
                  pathOptions={{ 
                    color: drone.status === 'active' ? '#39ff14' : drone.status === 'critical' ? '#ffcf00' : drone.status === 'rtl' ? '#9d4edd' : '#ff3b3b', 
                    weight: 2, 
                    opacity: 0.5,
                    dashArray: '4, 8'
                  }} 
                />
              )}
              <Marker 
                position={[drone.lat, drone.lng]} 
                icon={icons[drone.status]}
                zIndexOffset={drone.status === 'active' || drone.status === 'rtl' ? 1000 : 0}
              >
                <Popup className="drone-popup">
                  <div className="bg-swarm-panel p-2 min-w-[200px]">
                    <div className="border-b border-swarm-panel-light pb-2 mb-2 flex justify-between items-center">
                      <strong className="font-orbitron text-swarm-blue">{drone.id}</strong>
                      <span className="text-[10px] uppercase text-gray-400">{drone.status}</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-400 flex items-center gap-1"><Battery className="w-3 h-3"/> BATTERY</span>
                        <span className={drone.battery < 20 ? 'text-swarm-red' : 'text-white'}>{drone.battery.toFixed(0)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400 flex items-center gap-1"><Navigation className="w-3 h-3"/> ALTITUDE</span>
                        <span className="text-white">{drone.altitude.toFixed(0)}m</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400 flex items-center gap-1"><Activity className="w-3 h-3"/> SPEED</span>
                        <span className="text-white">{drone.speed.toFixed(0)}km/h</span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
