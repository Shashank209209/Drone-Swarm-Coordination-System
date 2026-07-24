import React, { useMemo } from 'react';
import { useSwarmStore } from '../store/useSwarmStore';
import { AlertTriangle, CheckCircle2, Battery, BatteryWarning, Wifi, Activity, Navigation } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

export default function Dashboard() {
  const { drones, alerts, dismissAlert, activeMission } = useSwarmStore();

  const stats = useMemo(() => {
    const active = drones.filter(d => d.status === 'active' || d.status === 'rtl').length;
    const idle = drones.filter(d => d.status === 'idle').length;
    const critical = drones.filter(d => d.status === 'critical').length;
    const offline = drones.filter(d => d.status === 'offline').length;
    
    return {
      total: drones.length,
      active, idle, critical, offline,
      healthData: [
        { name: 'Active', value: active, color: '#39ff14' },
        { name: 'Idle', value: idle, color: '#00d4ff' },
        { name: 'Critical', value: critical, color: '#ffcf00' },
        { name: 'Offline', value: offline, color: '#ff3b3b' },
      ]
    };
  }, [drones]);

  const topDrones = drones.slice(0, 4);

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 hud-border">
          <p className="text-xs text-gray-400 font-orbitron mb-1">TOTAL DRONES</p>
          <div className="text-3xl font-bold text-white">{stats.total}</div>
        </div>
        <div className="glass-panel p-4 hud-border text-swarm-green shadow-[inset_0_0_20px_rgba(57,255,20,0.05)]">
          <p className="text-xs font-orbitron mb-1 text-swarm-green-dim text-glow-green">ACTIVE</p>
          <div className="text-3xl font-bold">{stats.active}</div>
        </div>
        <div className="glass-panel p-4 hud-border text-swarm-yellow">
          <p className="text-xs font-orbitron mb-1 opacity-70">CRITICAL</p>
          <div className="text-3xl font-bold">{stats.critical}</div>
        </div>
        <div className="glass-panel p-4 hud-border-alert text-swarm-red shadow-[inset_0_0_20px_rgba(255,59,59,0.05)]">
          <p className="text-xs font-orbitron mb-1 text-swarm-red-dim text-glow-red">OFFLINE</p>
          <div className="text-3xl font-bold">{stats.offline}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Swarm Telemetry Overview */}
          <div className="glass-panel p-5 hud-border flex-1 flex flex-col">
            <h3 className="text-lg font-orbitron text-swarm-blue mb-4">LIVE TELEMETRY STREAM</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 overflow-y-auto pr-2 no-scrollbar">
              {topDrones.map(drone => (
                <div key={drone.id} className="border border-swarm-panel-light bg-swarm-panel-light/30 p-3 rounded relative overflow-hidden group hover:border-swarm-blue/50 transition-colors">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-orbitron font-bold text-white tracking-wider">{drone.id}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wider
                      ${drone.status === 'active' ? 'bg-swarm-green/20 text-swarm-green' : 
                        drone.status === 'idle' ? 'bg-swarm-blue/20 text-swarm-blue' : 
                        drone.status === 'critical' ? 'bg-swarm-yellow/20 text-swarm-yellow' : 
                        drone.status === 'rtl' ? 'bg-swarm-purple/20 text-swarm-purple' : 
                        'bg-swarm-red/20 text-swarm-red'}`}>
                      {drone.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      {drone.battery > 20 ? <Battery className="w-3 h-3 text-swarm-green" /> : <BatteryWarning className="w-3 h-3 text-swarm-red animate-pulse" />}
                      <span className={drone.battery <= 20 ? 'text-swarm-red' : 'text-gray-300'}>{drone.battery.toFixed(0)}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Navigation className="w-3 h-3 text-swarm-blue" />
                      <span className="text-gray-300">{drone.altitude.toFixed(0)}m</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="w-3 h-3 text-swarm-yellow" />
                      <span className="text-gray-300">{drone.speed.toFixed(0)}km/h</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wifi className="w-3 h-3 text-swarm-green" />
                      <span className="text-gray-300">99%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Swarm Health Ring Chart */}
          <div className="glass-panel p-5 hud-border h-64 flex flex-col">
            <h3 className="text-sm font-orbitron text-gray-400 mb-2">SWARM HEALTH</h3>
            <div className="flex-1 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.healthData}
                    innerRadius="60%"
                    outerRadius="80%"
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {stats.healthData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#14141d', border: '1px solid #1e1e2d' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                <span className="text-2xl font-bold font-orbitron text-white">{((stats.active / stats.total) * 100).toFixed(0)}%</span>
                <span className="text-[10px] text-gray-500">OPERATIONAL</span>
              </div>
            </div>
          </div>

          {/* Alerts Panel */}
          <div className="glass-panel p-5 hud-border flex-1 flex flex-col overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-orbitron text-gray-400">SYSTEM ALERTS</h3>
              <div className="w-2 h-2 rounded-full bg-swarm-red animate-pulse"></div>
            </div>
            <div className="flex-1 overflow-y-auto pr-2 space-y-3 no-scrollbar">
              {alerts.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500 opacity-50">
                  <CheckCircle2 className="w-8 h-8 mb-2" />
                  <span className="text-xs">ALL SYSTEMS NOMINAL</span>
                </div>
              ) : (
                alerts.map(alert => (
                  <div 
                    key={alert.id} 
                    className={`p-3 rounded border flex items-start gap-3 relative overflow-hidden group
                      ${alert.type === 'critical' ? 'bg-swarm-red/10 border-swarm-red/50 text-white' : 
                        alert.type === 'warning' ? 'bg-swarm-yellow/10 border-swarm-yellow/50 text-white' : 
                        'bg-swarm-blue/10 border-swarm-blue/50 text-gray-300'}`}
                  >
                    <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5
                      ${alert.type === 'critical' ? 'text-swarm-red animate-pulse' : 
                        alert.type === 'warning' ? 'text-swarm-yellow' : 'text-swarm-blue'}`} />
                    <div className="flex-1 text-sm">
                      <p>{alert.message}</p>
                      <span className="text-[10px] opacity-60 mt-1 block">
                        {alert.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    <button 
                      onClick={() => dismissAlert(alert.id)}
                      className="opacity-0 group-hover:opacity-100 absolute top-2 right-2 text-xs hover:text-white transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
