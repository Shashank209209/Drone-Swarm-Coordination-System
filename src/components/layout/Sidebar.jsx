import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, Crosshair, ListVideo, Activity, Settings as SettingsIcon } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/map', icon: Map, label: 'Live Map' },
  { path: '/mission', icon: Crosshair, label: 'Mission Planning' },
  { path: '/drones', icon: ListVideo, label: 'Drone Fleet' },
  { path: '/analytics', icon: Activity, label: 'Analytics' },
  { path: '/settings', icon: SettingsIcon, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-swarm-panel border-r border-swarm-panel-light h-full flex flex-col pt-4">
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-swarm-blue/20 border border-swarm-blue flex items-center justify-center animate-pulse-slow">
          <Crosshair className="text-swarm-blue w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold text-glow-blue text-swarm-blue">SwarmOps</h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-300",
              "hover:bg-swarm-blue-dim hover:text-swarm-blue border border-transparent",
              isActive ? "bg-swarm-blue-dim text-swarm-blue border-swarm-blue/50 text-glow-blue shadow-[inset_0_0_10px_rgba(0,212,255,0.2)]" : "text-gray-400"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium tracking-wide font-rajdhani text-lg">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-swarm-panel-light mt-auto">
        <div className="bg-swarm-bg p-3 rounded hud-border flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">SYS STATUS</span>
            <span className="text-xs text-swarm-green text-glow-green font-bold">ONLINE</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">UPLINK</span>
            <span className="text-xs text-swarm-blue">98.5%</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
