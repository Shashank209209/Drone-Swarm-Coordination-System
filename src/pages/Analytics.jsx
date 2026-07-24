import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';
import { Download, Filter, Info } from 'lucide-react';
import { useSwarmStore } from '../store/useSwarmStore';

export default function Analytics() {
  const { drones, activeMission, missionTimer, missionHistory, lastMissionMetrics } = useSwarmStore();

  let performanceData = [];
  let currentMissionName = '';

  if (activeMission) {
    currentMissionName = activeMission.name;
    const activeDrones = drones.filter(d => d.status === 'active' || d.status === 'critical' || d.status === 'rtl');
    performanceData = activeDrones.map(d => ({
      name: d.id,
      flightTime: Math.max(1, Math.floor(missionTimer / 60)), // Minutes
      distance: Math.max(0.1, Math.floor(d.speed * (missionTimer / 3600) * 10) / 10), // Km
    }));
  } else if (lastMissionMetrics) {
    currentMissionName = lastMissionMetrics.missionName;
    performanceData = lastMissionMetrics.drones;
  }

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-orbitron text-white">Post-Mission Analytics</h2>
          <p className="text-gray-400 text-sm mt-1">HISTORICAL DATA AND PERFORMANCE METRICS</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-swarm-panel border border-swarm-blue/50 text-swarm-blue hover:bg-swarm-blue hover:text-swarm-bg transition-colors font-orbitron text-sm">
          <Download className="w-4 h-4" />
          EXPORT CSV
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        <div className="glass-panel hud-border p-6 flex flex-col">
          <h3 className="text-sm font-orbitron text-swarm-blue mb-6">
            DRONE FLIGHT METRICS {currentMissionName ? `- ${currentMissionName.toUpperCase()}` : ''}
          </h3>
          <div className="flex-1 min-h-[300px]">
            {performanceData.length === 0 ? (
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 border border-dashed border-gray-700 rounded bg-swarm-bg/30">
                <Info className="w-8 h-8 mb-3 opacity-50" />
                <p className="font-orbitron tracking-widest text-sm text-center px-4">NO ACTIVE OR COMPLETED MISSION DATA YET</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={performanceData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2d" vertical={false} />
                  <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <YAxis stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#14141d', border: '1px solid #1e1e2d' }}
                    itemStyle={{ color: '#fff' }}
                    cursor={{ fill: 'rgba(0, 212, 255, 0.1)' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Bar dataKey="flightTime" name="Flight Time (min)" fill="#00d4ff" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="distance" name="Distance (km)" fill="#39ff14" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="glass-panel hud-border p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-orbitron text-swarm-blue">MISSION HISTORY</h3>
            <button className="text-gray-400 hover:text-white transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex-1 overflow-auto no-scrollbar border border-swarm-panel-light rounded">
            <table className="w-full text-left text-sm text-gray-300">
              <thead className="text-xs uppercase bg-swarm-panel-light/50 font-orbitron text-gray-400 sticky top-0">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Designation</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Coverage</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {missionHistory.map((mission, idx) => (
                  <tr key={mission.id} className={`border-b border-swarm-panel-light hover:bg-swarm-blue/5 transition-colors ${idx % 2 === 0 ? 'bg-swarm-bg/30' : ''}`}>
                    <td className="px-4 py-3 font-mono text-swarm-blue">{mission.id}</td>
                    <td className="px-4 py-3 text-white">{mission.name}</td>
                    <td className="px-4 py-3">{mission.date}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-swarm-panel-light h-1.5 rounded-full overflow-hidden">
                          <div className="bg-swarm-green h-full" style={{ width: `${mission.coverage}%` }}></div>
                        </div>
                        <span className="text-xs">{mission.coverage}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-[10px] uppercase font-bold rounded ${
                        mission.status === 'Completed' ? 'bg-swarm-green/20 text-swarm-green' : 'bg-swarm-red/20 text-swarm-red'
                      }`}>
                        {mission.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
