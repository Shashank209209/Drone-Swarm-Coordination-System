import React from 'react';
import { useSwarmStore } from '../store/useSwarmStore';
import { Battery, BatteryWarning, Navigation, Activity, ChevronRight, AlertOctagon, Anchor, Home } from 'lucide-react';

export default function DroneManagement() {
  const { drones, updateDroneState, addAlert } = useSwarmStore();

  const handleOverride = (id, command) => {
    let updates = {};
    if (command === 'RTL') {
      updates = { status: 'rtl', altitude: 50, speed: 15 };
      addAlert(`Drone ${id} returning to launch.`, 'warning');
    } else if (command === 'LAND') {
      updates = { status: 'idle', altitude: 0, speed: 0 };
      addAlert(`Drone ${id} performing emergency landing.`, 'critical');
    } else if (command === 'HOVER') {
      updates = { speed: 0 };
      addAlert(`Drone ${id} maintaining hover position.`, 'info');
    }
    updateDroneState(id, updates);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-orbitron text-white">Drone Fleet Command</h2>
        <p className="text-gray-400 text-sm mt-1">INDIVIDUAL UNIT TELEMETRY AND OVERRIDE</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 overflow-y-auto no-scrollbar pb-10">
        {drones.map((drone) => (
          <div key={drone.id} className="glass-panel hud-border p-5 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b border-swarm-panel-light pb-3">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]
                  ${drone.status === 'active' ? 'bg-swarm-green text-swarm-green' : 
                    drone.status === 'idle' ? 'bg-swarm-blue text-swarm-blue' : 
                    drone.status === 'critical' ? 'bg-swarm-yellow text-swarm-yellow animate-pulse' : 
                    drone.status === 'rtl' ? 'bg-swarm-purple text-swarm-purple animate-pulse' : 
                    'bg-swarm-red text-swarm-red'}`}
                ></div>
                <h3 className="text-lg font-orbitron font-bold text-white tracking-wider">{drone.id}</h3>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">{drone.status}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm mb-2">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-500 font-orbitron">POWER</span>
                <div className="flex items-center gap-2">
                  {drone.battery > 20 ? <Battery className="w-4 h-4 text-swarm-green" /> : <BatteryWarning className="w-4 h-4 text-swarm-red animate-pulse" />}
                  <span className={drone.battery <= 20 ? 'text-swarm-red font-bold' : 'text-white'}>
                    {drone.battery.toFixed(1)}%
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-500 font-orbitron">ALTITUDE</span>
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-swarm-blue" />
                  <span className="text-white">{drone.altitude.toFixed(1)} m</span>
                </div>
              </div>
              
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-500 font-orbitron">VELOCITY</span>
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-swarm-yellow" />
                  <span className="text-white">{drone.speed.toFixed(1)} km/h</span>
                </div>
              </div>
            </div>

            {/* Manual Override Controls */}
            <div className="grid grid-cols-3 gap-2 mt-auto pt-4 border-t border-swarm-panel-light">
              <button 
                onClick={() => handleOverride(drone.id, 'HOVER')}
                disabled={drone.status === 'offline' || drone.status === 'idle'}
                className="py-2 bg-swarm-panel-light/50 border border-swarm-panel-light hover:border-swarm-blue hover:text-swarm-blue text-xs font-orbitron text-gray-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center gap-1"
              >
                <Anchor className="w-4 h-4" />
                HOVER
              </button>
              <button 
                onClick={() => handleOverride(drone.id, 'RTL')}
                disabled={drone.status === 'offline'}
                className="py-2 bg-swarm-panel-light/50 border border-swarm-panel-light hover:border-swarm-yellow hover:text-swarm-yellow text-xs font-orbitron text-gray-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center gap-1"
              >
                <Home className="w-4 h-4" />
                RTL
              </button>
              <button 
                onClick={() => handleOverride(drone.id, 'LAND')}
                disabled={drone.status === 'offline'}
                className="py-2 bg-swarm-red/10 border border-swarm-red/30 hover:border-swarm-red hover:bg-swarm-red hover:text-white text-swarm-red text-xs font-orbitron transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center gap-1"
              >
                <AlertOctagon className="w-4 h-4" />
                LAND
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
