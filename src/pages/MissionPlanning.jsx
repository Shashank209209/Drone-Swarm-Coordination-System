import React, { useState } from 'react';
import { useSwarmStore } from '../store/useSwarmStore';
import { useNavigate } from 'react-router-dom';
import { Rocket, Map as MapIcon, Layers, AlertTriangle, Battery, BatteryWarning, CheckCircle2, XCircle, Users } from 'lucide-react';

export default function MissionPlanning() {
  const { launchMission, activeMission, drones } = useSwarmStore();
  const navigate = useNavigate();

  const [missionName, setMissionName] = useState('Operation Overwatch');
  const [selectedDroneIds, setSelectedDroneIds] = useState([]);
  const [pattern, setPattern] = useState('grid');
  const [maxAltitude, setMaxAltitude] = useState(120);

  const availableDrones = drones.filter(d => d.status !== 'offline');

  const toggleDrone = (id) => {
    setSelectedDroneIds(prev =>
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const selectAll = () => setSelectedDroneIds(availableDrones.map(d => d.id));
  const clearAll = () => setSelectedDroneIds([]);

  const handleLaunch = (e) => {
    e.preventDefault();
    if (selectedDroneIds.length === 0) return;
    launchMission({
      name: missionName,
      droneIds: selectedDroneIds,
      drones: selectedDroneIds.length,
      pattern,
      maxAltitude,
      zoneCenter: [12.9640, 77.7135],
      radius: 1500
    });
    navigate('/dashboard');
  };

  const statusColor = (status) => {
    if (status === 'active') return { dot: 'bg-swarm-green', badge: 'text-swarm-green' };
    if (status === 'critical') return { dot: 'bg-swarm-yellow animate-pulse', badge: 'text-swarm-yellow' };
    if (status === 'rtl') return { dot: 'bg-swarm-purple animate-pulse', badge: 'text-swarm-purple' };
    return { dot: 'bg-swarm-blue', badge: 'text-swarm-blue' };
  };

  return (
    <div className="max-w-5xl mx-auto h-full flex flex-col gap-6 overflow-y-auto no-scrollbar pb-10">
      <div>
        <h2 className="text-2xl font-orbitron text-white">Mission Builder</h2>
        <p className="text-gray-400 text-sm mt-1">DEFINE PARAMETERS FOR SWARM DEPLOYMENT</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main form */}
        <div className="md:col-span-2 glass-panel hud-border p-6 flex flex-col gap-6">
          <form onSubmit={handleLaunch} className="flex flex-col gap-6">
            {/* Mission Name */}
            <div>
              <label className="block text-xs font-orbitron text-swarm-blue mb-2">MISSION DESIGNATION</label>
              <input
                type="text"
                value={missionName}
                onChange={(e) => setMissionName(e.target.value)}
                className="w-full bg-swarm-panel-light/50 border border-swarm-panel-light p-3 text-white focus:border-swarm-blue outline-none transition-colors"
                required
              />
            </div>

            {/* Drone Selection Grid */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="flex items-center gap-2 text-xs font-orbitron text-swarm-blue">
                  <Users className="w-3 h-3" />
                  SELECT DEPLOYMENT UNITS
                  <span className="ml-1 px-2 py-0.5 bg-swarm-blue/20 text-swarm-blue rounded text-[10px]">
                    {selectedDroneIds.length} / {availableDrones.length} selected
                  </span>
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={selectAll}
                    className="text-[10px] font-orbitron px-2 py-1 border border-swarm-green/50 text-swarm-green hover:bg-swarm-green/10 transition-colors flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3 h-3" /> ALL
                  </button>
                  <button
                    type="button"
                    onClick={clearAll}
                    className="text-[10px] font-orbitron px-2 py-1 border border-swarm-red/50 text-swarm-red hover:bg-swarm-red/10 transition-colors flex items-center gap-1"
                  >
                    <XCircle className="w-3 h-3" /> CLEAR
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {drones.map((drone) => {
                  const isSelected = selectedDroneIds.includes(drone.id);
                  const isOffline = drone.status === 'offline';
                  const colors = statusColor(drone.status);

                  return (
                    <button
                      key={drone.id}
                      type="button"
                      onClick={() => !isOffline && toggleDrone(drone.id)}
                      disabled={isOffline}
                      className={`relative p-3 border rounded text-left transition-all duration-200
                        ${isOffline
                          ? 'opacity-40 cursor-not-allowed border-gray-700 bg-swarm-bg'
                          : isSelected
                          ? 'border-swarm-blue bg-swarm-blue/15 shadow-[0_0_12px_rgba(0,240,255,0.2)]'
                          : 'border-swarm-panel-light bg-swarm-panel-light/20 hover:border-swarm-blue/40 hover:bg-swarm-blue/5'
                        }`}
                    >
                      {isSelected && (
                        <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-swarm-blue flex items-center justify-center">
                          <CheckCircle2 className="w-3 h-3 text-swarm-bg" />
                        </div>
                      )}

                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-2 h-2 rounded-full shrink-0 ${colors.dot}`}></div>
                        <span className={`text-xs font-orbitron font-bold ${isSelected ? 'text-swarm-blue' : 'text-white'}`}>
                          {drone.id}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 text-[10px]">
                        {drone.battery > 20
                          ? <Battery className="w-3 h-3 text-swarm-green shrink-0" />
                          : <BatteryWarning className="w-3 h-3 text-swarm-red shrink-0 animate-pulse" />
                        }
                        <div className="flex-1 bg-swarm-panel-light h-1 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${drone.battery > 50 ? 'bg-swarm-green' : drone.battery > 20 ? 'bg-swarm-yellow' : 'bg-swarm-red'}`}
                            style={{ width: `${drone.battery}%` }}
                          />
                        </div>
                        <span className={`${drone.battery <= 20 ? 'text-swarm-red' : 'text-gray-400'}`}>
                          {drone.battery.toFixed(0)}%
                        </span>
                      </div>

                      <div className={`mt-1.5 text-[9px] uppercase font-bold ${colors.badge}`}>
                        {drone.status}
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedDroneIds.length === 0 && !activeMission && (
                <p className="text-[11px] text-swarm-yellow mt-2 font-orbitron">
                  ⚠ Select at least one drone to initiate deployment
                </p>
              )}
            </div>

            {/* Flight config */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-orbitron text-swarm-blue mb-2 flex items-center gap-2">
                  <Layers className="w-3 h-3" /> FLIGHT PATTERN
                </label>
                <select
                  value={pattern}
                  onChange={(e) => setPattern(e.target.value)}
                  className="w-full bg-swarm-panel-light/50 border border-swarm-panel-light p-3 text-white focus:border-swarm-blue outline-none transition-colors appearance-none"
                >
                  <option value="grid">Grid Search</option>
                  <option value="spiral">Expanding Spiral</option>
                  <option value="perimeter">Perimeter Patrol</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-orbitron text-swarm-blue mb-2">MAX ALTITUDE (M)</label>
                <input
                  type="number"
                  value={maxAltitude}
                  onChange={(e) => setMaxAltitude(parseInt(e.target.value))}
                  className="w-full bg-swarm-panel-light/50 border border-swarm-panel-light p-3 text-white focus:border-swarm-blue outline-none transition-colors"
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-6 border-t border-swarm-panel-light flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={activeMission !== null || selectedDroneIds.length === 0}
                className={`flex-1 min-w-[200px] py-4 font-orbitron font-bold tracking-widest flex items-center justify-center gap-3 border transition-all duration-300
                  ${activeMission || selectedDroneIds.length === 0
                    ? 'bg-swarm-panel-light border-gray-600 text-gray-500 cursor-not-allowed'
                    : 'bg-swarm-blue/20 border-swarm-blue text-swarm-blue hover:bg-swarm-blue hover:text-swarm-bg shadow-[0_0_15px_rgba(0,212,255,0.3)]'
                  }`}
              >
                <Rocket className="w-5 h-5" />
                {activeMission ? 'MISSION IN PROGRESS' : `DEPLOY ${selectedDroneIds.length} UNIT${selectedDroneIds.length !== 1 ? 'S' : ''}`}
              </button>

              {activeMission && (
                <>
                  <button
                    type="button"
                    onClick={() => useSwarmStore.getState().completeMission()}
                    className="flex-1 min-w-[160px] py-4 font-orbitron font-bold tracking-widest flex items-center justify-center gap-3 border border-swarm-green text-swarm-green bg-swarm-green/10 hover:bg-swarm-green hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(57,255,20,0.3)]"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    COMPLETE
                  </button>
                  <button
                    type="button"
                    onClick={() => useSwarmStore.getState().abortMission()}
                    className="flex-1 min-w-[160px] py-4 font-orbitron font-bold tracking-widest flex items-center justify-center gap-3 border border-swarm-red text-swarm-red bg-swarm-red/10 hover:bg-swarm-red hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(255,59,59,0.3)]"
                  >
                    <AlertTriangle className="w-5 h-5" />
                    ABORT
                  </button>
                </>
              )}
            </div>
          </form>
        </div>

        {/* Side panel */}
        <div className="flex flex-col gap-4">
          <div className="glass-panel hud-border p-5 flex flex-col">
            <h3 className="text-sm font-orbitron text-gray-400 border-b border-swarm-panel-light pb-2 mb-4">DEPLOYMENT ZONE</h3>
            <div className="flex-1 min-h-[140px] bg-swarm-bg border border-swarm-blue/30 relative flex items-center justify-center overflow-hidden">
              <MapIcon className="w-10 h-10 text-swarm-blue/20" />
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
              <div className="absolute top-1/2 left-1/2 w-24 h-24 border-2 border-swarm-blue/50 rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                <div className="w-1 h-1 bg-swarm-blue rounded-full"></div>
              </div>
              {selectedDroneIds.length > 0 && (
                <div className="absolute bottom-2 right-2 bg-swarm-blue/20 border border-swarm-blue/50 px-2 py-1 text-[10px] font-orbitron text-swarm-blue">
                  {selectedDroneIds.length} UNIT{selectedDroneIds.length !== 1 ? 'S' : ''} READY
                </div>
              )}
            </div>
            <div className="mt-4 space-y-2 text-xs text-gray-400 font-mono">
              <div className="flex justify-between"><span>LAT:</span> <span className="text-white">12.9640 N</span></div>
              <div className="flex justify-between"><span>LNG:</span> <span className="text-white">77.7135 E</span></div>
              <div className="flex justify-between"><span>RADIUS:</span> <span className="text-white">1.5 KM</span></div>
            </div>
          </div>

          {selectedDroneIds.length > 0 && (
            <div className="glass-panel hud-border p-5">
              <h3 className="text-xs font-orbitron text-swarm-blue mb-3">MISSION ROSTER</h3>
              <div className="space-y-1.5 max-h-48 overflow-y-auto no-scrollbar">
                {selectedDroneIds.map(id => {
                  const drone = drones.find(d => d.id === id);
                  if (!drone) return null;
                  return (
                    <div key={id} className="flex items-center justify-between text-xs border border-swarm-panel-light bg-swarm-panel-light/20 px-2 py-1.5 rounded">
                      <span className="font-orbitron text-white">{id}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-12 bg-swarm-panel h-1 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${drone.battery > 50 ? 'bg-swarm-green' : drone.battery > 20 ? 'bg-swarm-yellow' : 'bg-swarm-red'}`}
                            style={{ width: `${drone.battery}%` }}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleDrone(id)}
                          className="text-swarm-red hover:text-red-300 transition-colors ml-1"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
