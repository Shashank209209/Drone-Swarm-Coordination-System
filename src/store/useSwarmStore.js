import { create } from 'zustand';

// Generate some initial mock drones
const initialDrones = Array.from({ length: 12 }).map((_, i) => ({
  id: `DRN-${(i + 1).toString().padStart(3, '0')}`,
  status: i < 8 ? 'active' : i < 10 ? 'idle' : 'critical',
  battery: Math.floor(Math.random() * 80) + 20, // 20% to 100%
  altitude: i < 8 ? Math.floor(Math.random() * 100) + 50 : 0, // 50m to 150m if active
  speed: i < 8 ? Math.floor(Math.random() * 20) + 10 : 0, // 10km/h to 30km/h if active
  // Starting somewhere around a central point (AECS Layout Block A, Bengaluru)
  lat: 12.9640 + (Math.random() - 0.5) * 0.05,
  lng: 77.7135 + (Math.random() - 0.5) * 0.05,
  history: [], // For path history on map
}));

const formatDuration = (seconds) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) {
    return `${h}h ${m}m`;
  }
  if (m > 0) {
    return `${m}m ${s}s`;
  }
  return `${s}s`;
};

export const useSwarmStore = create((set, get) => ({
  drones: initialDrones,
  activeMission: null,
  missionTimer: 0,
  isSimulating: false,
  simulationInterval: null,
  alerts: [
    { id: 1, type: 'warning', message: 'High wind detected in Sector 4', timestamp: new Date() }
  ],
  missionHistory: [
    { id: 'MSN-001', name: 'Alpha Search', date: '2026-04-20', duration: '2h 15m', coverage: 95, status: 'Completed' },
    { id: 'MSN-002', name: 'Bravo Recon', date: '2026-04-22', duration: '1h 30m', coverage: 88, status: 'Completed' },
    { id: 'MSN-003', name: 'Charlie Rescue', date: '2026-04-25', duration: '4h 05m', coverage: 100, status: 'Completed' },
    { id: 'MSN-004', name: 'Delta Patrol', date: '2026-04-28', duration: '3h 45m', coverage: 92, status: 'Aborted' },
  ],
  lastMissionMetrics: null,

  addAlert: (message, type = 'warning') => {
    set((state) => ({
      alerts: [{ id: Date.now(), type, message, timestamp: new Date() }, ...state.alerts].slice(0, 10)
    }));
  },

  dismissAlert: (id) => {
    set((state) => ({
      alerts: state.alerts.filter((a) => a.id !== id)
    }));
  },

  settings: {
    commsFreq: '2.4GHz',
    collisionAvoidance: true,
    autoReturn: true,
  },

  updateSettings: (newSettings) => {
    set((state) => ({
      settings: { ...state.settings, ...newSettings }
    }));
  },

  startSimulation: () => {
    const { isSimulating, simulationInterval } = get();
    if (isSimulating) return;

    const interval = setInterval(() => {
      set((state) => {
        const updatedDrones = state.drones.map((drone) => {
          if (drone.status === 'idle') return drone;
          if (drone.status === 'offline') return drone;

          // Decrease battery slowly
          const newBattery = Math.max(0, drone.battery - (Math.random() * 0.5));
          let newStatus = drone.status;
          let newAltitude = drone.altitude;
          let newSpeed = drone.speed;
          let newLat = drone.lat;
          let newLng = drone.lng;
          
          if (newBattery < 20 && drone.status !== 'critical' && drone.status !== 'rtl' && drone.status !== 'offline') {
            const autoReturnEnabled = get().settings?.autoReturn !== false;
            if (autoReturnEnabled) {
              newStatus = 'rtl';
              newAltitude = 50;
              newSpeed = 15;
              get().addAlert(`AUTOMATIC RTL: Drone ${drone.id} battery low (${newBattery.toFixed(1)}%). Triggering Return-to-Launch.`, 'warning');
            } else {
              newStatus = 'critical';
              get().addAlert(`Drone ${drone.id} battery critical (${newBattery.toFixed(1)}%)`, 'critical');
            }
          } else if (newBattery === 0) {
            newStatus = 'offline';
            newAltitude = 0;
            newSpeed = 0;
            get().addAlert(`Drone ${drone.id} went offline`, 'critical');
          }

          // Randomize or direct coordinates to simulate movement
          if (newStatus === 'rtl') {
            const homeLat = 12.9640;
            const homeLng = 77.7135;
            
            const latDiff = homeLat - drone.lat;
            const lngDiff = homeLng - drone.lng;
            const distance = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff);
            
            if (distance > 0.0005) {
              newLat = drone.lat + (latDiff / distance) * 0.0004;
              newLng = drone.lng + (lngDiff / distance) * 0.0004;
            } else {
              newStatus = 'idle';
              newAltitude = 0;
              newSpeed = 0;
              newLat = homeLat;
              newLng = homeLng;
              get().addAlert(`Drone ${drone.id} has successfully returned to launch pad and landed.`, 'info');
            }
          } else if (newStatus === 'active' || newStatus === 'critical') {
            newLat = drone.lat + (Math.random() - 0.5) * 0.001;
            newLng = drone.lng + (Math.random() - 0.5) * 0.001;
            newAltitude = Math.max(10, Math.min(200, drone.altitude + (Math.random() - 0.5) * 5));
            newSpeed = Math.max(5, Math.min(50, drone.speed + (Math.random() - 0.5) * 2));
          }
          
          // Keep a short history for map trails
          const newHistory = [...drone.history, { lat: drone.lat, lng: drone.lng }].slice(-20);

          return {
            ...drone,
            status: newStatus,
            battery: newBattery,
            altitude: newAltitude,
            speed: newSpeed,
            lat: newLat,
            lng: newLng,
            history: newHistory,
          };
        });

        return {
          drones: updatedDrones,
          missionTimer: state.activeMission ? state.missionTimer + 3 : state.missionTimer,
        };
      });
    }, 3000);

    set({ isSimulating: true, simulationInterval: interval });
  },

  stopSimulation: () => {
    const { simulationInterval } = get();
    if (simulationInterval) clearInterval(simulationInterval);
    set({ isSimulating: false, simulationInterval: null });
  },

  saveMissionMetrics: (status) => {
    const { activeMission, drones, missionTimer } = get();
    if (!activeMission) return;

    const allocatedCount = activeMission.drones || 8;
    const participatingDrones = drones
      .slice(0, allocatedCount)
      .filter(d => d.status !== 'offline');

    const metrics = participatingDrones.map(d => {
      const flightTime = Math.max(1, Math.floor(missionTimer / 60)); // Minutes
      const distance = Math.max(0.1, Math.floor(d.speed * (missionTimer / 3600) * 10) / 10); // Km
      return {
        name: d.id,
        flightTime,
        distance,
      };
    });

    const newHistoryEntry = {
      id: `MSN-${String(get().missionHistory.length + 1).padStart(3, '0')}`,
      name: activeMission.name,
      date: new Date().toISOString().split('T')[0],
      duration: formatDuration(missionTimer),
      coverage: status === 'Completed' ? 100 : Math.floor(Math.random() * 20) + 75,
      status: status
    };

    set((state) => ({
      missionHistory: [newHistoryEntry, ...state.missionHistory],
      lastMissionMetrics: {
        missionName: activeMission.name,
        drones: metrics,
      }
    }));
  },

  launchMission: (missionConfig) => {
    const allocatedCount = missionConfig.droneIds ? missionConfig.droneIds.length : missionConfig.drones || 0;
    set({
      activeMission: missionConfig,
      missionTimer: 0,
      drones: get().drones.map((d) => {
        if (d.status === 'offline') return d;
        if (missionConfig.droneIds && missionConfig.droneIds.includes(d.id)) {
          return { ...d, status: 'active', battery: Math.floor(Math.random() * 40) + 60 };
        }
        return { ...d, status: 'idle', speed: 0, altitude: 0 };
      })
    });
    get().addAlert(`Mission ${missionConfig.name} launched with ${allocatedCount} drones`, 'info');
    get().startSimulation();
  },

  abortMission: () => {
    const { activeMission } = get();
    if (!activeMission) return;
    
    get().saveMissionMetrics('Aborted');
    
    set((state) => ({
      activeMission: null,
      drones: state.drones.map(d => d.status === 'active' || d.status === 'critical' || d.status === 'rtl' ? { ...d, speed: 0, status: 'idle' } : d)
    }));
    get().addAlert('MISSION ABORTED. All active drones holding position.', 'critical');
  },

  completeMission: () => {
    const { activeMission } = get();
    if (!activeMission) return;
    
    get().saveMissionMetrics('Completed');
    
    set((state) => ({
      activeMission: null,
      drones: state.drones.map(d => d.status === 'active' || d.status === 'critical' ? { ...d, status: 'rtl', altitude: 50, speed: 15 } : d)
    }));
    get().addAlert('MISSION COMPLETED. All active drones initiating auto-RTL return flight.', 'info');
  },

  updateDroneState: (id, updates) => {
    set((state) => ({
      drones: state.drones.map(d => d.id === id ? { ...d, ...updates } : d)
    }));
  }
}));
