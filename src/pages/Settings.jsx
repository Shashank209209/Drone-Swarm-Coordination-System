import React, { useState, useEffect } from 'react';
import { Server, Radio, ShieldAlert, Users } from 'lucide-react';
import { useSwarmStore } from '../store/useSwarmStore';

const defaultOperators = [
  { id: 'commander', name: 'Cmdr. Shepard', role: 'MISSION COMMANDER', password: 'admin123', status: 'ACTIVE' },
  { id: 'janedoe', name: 'Jane Doe', role: 'DATA ANALYST', password: 'password123', status: 'OFFLINE' }
];

export default function Settings() {
  const { settings, updateSettings, addAlert } = useSwarmStore();
  const [commsFreq, setCommsFreq] = useState(settings?.commsFreq || '2.4GHz');
  const [collisionAvoidance, setCollisionAvoidance] = useState(settings?.collisionAvoidance !== false);
  const [autoReturn, setAutoReturn] = useState(settings?.autoReturn !== false);

  const [operators, setOperators] = useState(() => {
    const saved = localStorage.getItem('swarmops_operators');
    if (!saved) {
      localStorage.setItem('swarmops_operators', JSON.stringify(defaultOperators));
      return defaultOperators;
    }
    return JSON.parse(saved);
  });

  const [showProvision, setShowProvision] = useState(false);
  const [newOp, setNewOp] = useState({ name: '', id: '', password: '', role: 'FIELD OPERATOR' });

  const handleApplyChanges = () => {
    updateSettings({ commsFreq, collisionAvoidance, autoReturn });
    addAlert('System configuration updated. Swarm protocol changes applied successfully.', 'info');
  };

  const handleAddOperator = (e) => {
    e.preventDefault();
    if (!newOp.name || !newOp.id || !newOp.password) return;
    
    const updated = [...operators, { ...newOp, status: 'OFFLINE' }];
    setOperators(updated);
    localStorage.setItem('swarmops_operators', JSON.stringify(updated));
    setShowProvision(false);
    setNewOp({ name: '', id: '', password: '', role: 'FIELD OPERATOR' });
  };

  return (
    <div className="max-w-5xl mx-auto h-full flex flex-col gap-6 overflow-y-auto no-scrollbar pb-10">
      <div>
        <h2 className="text-2xl font-orbitron text-white">System Configuration</h2>
        <p className="text-gray-400 text-sm mt-1">SWARM PARAMETERS AND SYSTEM HEALTH</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 shrink-0">
        <div className="glass-panel hud-border p-6 flex items-start gap-4 text-swarm-green shadow-[inset_0_0_15px_rgba(57,255,20,0.05)]">
          <Server className="w-8 h-8 mt-1" />
          <div>
            <h4 className="font-orbitron font-bold">SERVER STATUS</h4>
            <p className="text-xs text-gray-400 mt-1">Local Edge Node: ACTIVE</p>
            <p className="text-xs text-gray-400">Latency: 12ms</p>
          </div>
        </div>
        
        <div className="glass-panel hud-border p-6 flex items-start gap-4 text-swarm-blue shadow-[inset_0_0_15px_rgba(0,212,255,0.05)]">
          <Radio className="w-8 h-8 mt-1" />
          <div>
            <h4 className="font-orbitron font-bold">RF UPLINK</h4>
            <p className="text-xs text-gray-400 mt-1">Signal Strength: 98%</p>
            <p className="text-xs text-gray-400">Encryption: AES-256</p>
          </div>
        </div>
        
        <div className="glass-panel p-6 flex items-start gap-4 text-swarm-yellow border border-swarm-yellow/30 shadow-[inset_0_0_15px_rgba(255,207,0,0.05)]">
          <ShieldAlert className="w-8 h-8 mt-1" />
          <div>
            <h4 className="font-orbitron font-bold">SECURITY</h4>
            <p className="text-xs text-gray-400 mt-1">Intrusion Detection: ONLINE</p>
            <p className="text-xs text-gray-400">Last Audit: 2h ago</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
        <div className="glass-panel hud-border p-6 flex flex-col gap-6">
          <h3 className="text-sm font-orbitron text-swarm-blue border-b border-swarm-panel-light pb-2">SWARM BEHAVIOR PROTOCOLS</h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Communication Frequency</h4>
                <p className="text-xs text-gray-400 mt-1">Telemetry update rate and channel</p>
              </div>
              <select 
                value={commsFreq}
                onChange={(e) => setCommsFreq(e.target.value)}
                className="bg-swarm-panel-light border border-swarm-panel-light p-2 text-white outline-none focus:border-swarm-blue"
              >
                <option value="900MHz">900 MHz (Long Range)</option>
                <option value="2.4GHz">2.4 GHz (Standard)</option>
                <option value="5.8GHz">5.8 GHz (High Bandwidth)</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Collision Avoidance (AI)</h4>
                <p className="text-xs text-gray-400 mt-1">Enable autonomous obstacle routing</p>
              </div>
              <button 
                onClick={() => setCollisionAvoidance(!collisionAvoidance)}
                className={`w-12 h-6 rounded-full relative transition-colors ${collisionAvoidance ? 'bg-swarm-green' : 'bg-gray-600'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${collisionAvoidance ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Auto Return-to-Launch (RTL)</h4>
                <p className="text-xs text-gray-400 mt-1">Return home at 20% battery automatically</p>
              </div>
              <button 
                onClick={() => setAutoReturn(!autoReturn)}
                className={`w-12 h-6 rounded-full relative transition-colors ${autoReturn ? 'bg-swarm-green' : 'bg-gray-600'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${autoReturn ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
            
            <button 
               onClick={handleApplyChanges}
               className="w-full mt-4 py-3 border border-swarm-blue text-swarm-blue hover:bg-swarm-blue hover:text-swarm-bg transition-colors font-orbitron font-bold"
             >
               APPLY PROTOCOL CHANGES
             </button>
          </div>
        </div>

        <div className="glass-panel hud-border p-6 flex flex-col">
          <div className="flex justify-between items-center border-b border-swarm-panel-light pb-2 mb-4 shrink-0">
            <h3 className="text-sm font-orbitron text-swarm-blue">AUTHORIZED OPERATORS</h3>
            <Users className="w-4 h-4 text-swarm-blue" />
          </div>
          
          <div className="space-y-4 flex-1 overflow-y-auto no-scrollbar pb-4">
            {operators.map((op) => (
              <div key={op.id} className="flex items-center justify-between bg-swarm-panel-light/30 p-3 rounded border border-swarm-panel-light">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${op.status === 'ACTIVE' ? 'bg-swarm-blue/20 text-swarm-blue' : 'bg-gray-600 text-gray-300'}`}>
                    {op.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">{op.name}</p>
                    <p className="text-[10px] text-gray-400 font-orbitron">{op.role}</p>
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded border ${op.status === 'ACTIVE' ? 'text-swarm-green border-swarm-green' : 'text-gray-500 border-gray-500'}`}>
                  {op.status}
                </span>
              </div>
            ))}
            
            {showProvision && (
              <form onSubmit={handleAddOperator} className="bg-swarm-bg p-4 border border-swarm-blue/50 rounded mt-4">
                <h4 className="text-xs font-orbitron text-swarm-blue mb-3">NEW OPERATOR PROVISIONING</h4>
                <div className="space-y-3">
                  <input type="text" placeholder="Full Name" value={newOp.name} onChange={e => setNewOp({...newOp, name: e.target.value})} className="w-full bg-swarm-panel-light p-2 text-xs text-white border border-transparent focus:border-swarm-blue outline-none" required />
                  <input type="text" placeholder="Operator ID (Username)" value={newOp.id} onChange={e => setNewOp({...newOp, id: e.target.value})} className="w-full bg-swarm-panel-light p-2 text-xs text-white border border-transparent focus:border-swarm-blue outline-none" required />
                  <input type="password" placeholder="Authorization Code" value={newOp.password} onChange={e => setNewOp({...newOp, password: e.target.value})} className="w-full bg-swarm-panel-light p-2 text-xs text-white border border-transparent focus:border-swarm-blue outline-none" required />
                  <select value={newOp.role} onChange={e => setNewOp({...newOp, role: e.target.value})} className="w-full bg-swarm-panel-light p-2 text-xs text-white border border-transparent focus:border-swarm-blue outline-none">
                    <option value="MISSION COMMANDER">MISSION COMMANDER</option>
                    <option value="FIELD OPERATOR">FIELD OPERATOR</option>
                    <option value="DATA ANALYST">DATA ANALYST</option>
                  </select>
                  <div className="flex gap-2 pt-2">
                    <button type="submit" className="flex-1 bg-swarm-blue/20 text-swarm-blue border border-swarm-blue py-2 text-xs font-orbitron font-bold hover:bg-swarm-blue hover:text-swarm-bg transition-colors">AUTHORIZE</button>
                    <button type="button" onClick={() => setShowProvision(false)} className="px-4 border border-swarm-panel-light text-gray-400 hover:text-white transition-colors text-xs font-orbitron">CANCEL</button>
                  </div>
                </div>
              </form>
            )}
          </div>
          
          {!showProvision && (
            <button onClick={() => setShowProvision(true)} className="mt-auto py-3 border border-swarm-panel-light text-gray-400 hover:text-white hover:border-white transition-colors font-orbitron text-sm shrink-0">
              + PROVISION NEW OPERATOR
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
