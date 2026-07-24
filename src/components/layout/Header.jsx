import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSwarmStore } from '../../store/useSwarmStore';
import { Bell, User, Clock, LogOut, Shield } from 'lucide-react';
import { format } from 'date-fns';

export default function Header() {
  const navigate = useNavigate();
  const { activeMission, missionTimer, startSimulation } = useSwarmStore();
  const [time, setTime] = useState(new Date());
  const username = localStorage.getItem('swarmops_user_name') || 'Cmdr. Shepard';
  const role = localStorage.getItem('swarmops_user_role') || 'MISSION COMMANDER';
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    // Start simulation immediately on load for demo purposes
    startSimulation();
    return () => clearInterval(timer);
  }, [startSimulation]);

  const handleLogout = () => {
    localStorage.removeItem('swarmops_auth');
    localStorage.removeItem('swarmops_user_id');
    localStorage.removeItem('swarmops_user_name');
    localStorage.removeItem('swarmops_user_role');
    navigate('/login');
  };

  const formatMissionTimer = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <header className="h-16 bg-swarm-panel border-b border-swarm-panel-light flex items-center justify-between px-6 z-10 relative">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 mr-4 hidden md:flex">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-neon-purple to-neon-blue p-[1px]">
            <div className="w-full h-full bg-swarm-panel rounded-[3px] flex items-center justify-center">
              <Shield className="w-4 h-4 text-neon-blue" />
            </div>
          </div>
          <span className="text-lg font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-blue">SwarmOps</span>
        </div>
        
        <div className="flex flex-col pl-6 border-l border-swarm-panel-light">
          <span className="text-[10px] text-gray-500 font-orbitron">CURRENT MISSION</span>
          <span className="text-sm text-neon-blue font-medium">
            {activeMission ? activeMission.name : 'STANDBY MODE'}
          </span>
        </div>
        
        {activeMission && (
          <div className="flex items-center gap-2 bg-swarm-bg px-3 py-1 rounded border border-swarm-blue/30">
            <Clock className="w-4 h-4 text-swarm-blue" />
            <span className="font-orbitron text-sm text-white tracking-widest">
              {formatMissionTimer(missionTimer)}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right flex flex-col">
          <span className="text-[10px] text-gray-500 font-orbitron">LOCAL TIME</span>
          <span className="text-sm text-gray-300 font-orbitron tracking-widest">{format(time, 'HH:mm:ss')}</span>
        </div>
        
        <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-swarm-red rounded-full shadow-[0_0_5px_#ff3b3b]"></span>
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-swarm-panel-light">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium text-white">{username}</div>
            <div className="text-[10px] text-swarm-blue">{role}</div>
          </div>
          <div className="w-9 h-9 rounded bg-swarm-panel-light border border-swarm-blue/50 flex items-center justify-center overflow-hidden">
            <User className="w-5 h-5 text-gray-400" />
          </div>
          <button 
            onClick={handleLogout}
            className="ml-2 p-2 text-gray-400 hover:text-swarm-red transition-colors group relative"
            title="Log Out"
          >
            <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </header>
  );
}
