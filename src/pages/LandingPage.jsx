import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Radio, LocateFixed, Network, ChevronRight, Mail, MapPin, Phone, Battery, Activity, Wifi, UserPlus, Map, BarChart2, Crosshair, Layers } from 'lucide-react';

const Reveal = ({ children, delay = '0s', className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'} ${className}`}
      style={{ animationDelay: isVisible ? delay : '0s' }}
    >
      {children}
    </div>
  );
};

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-swarm-bg text-white font-inter selection:bg-neon-pink/30">
      
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-swarm-bg/80 backdrop-blur-lg border-b border-white/10 py-4 shadow-[0_0_20px_rgba(157,78,221,0.1)]' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-purple to-neon-blue p-[2px]">
              <div className="w-full h-full bg-swarm-bg rounded-md flex items-center justify-center">
                <Shield className="w-5 h-5 text-neon-blue" />
              </div>
            </div>
            <span className="text-xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-blue">SwarmX</span>
          </div>
          
          <div className="hidden md:flex gap-8 font-orbitron text-sm tracking-widest text-gray-300">
            <a href="#home" className="hover:text-neon-pink transition-colors">HOME</a>
            <a href="#features" className="hover:text-neon-pink transition-colors">FEATURES</a>
            <a href="#simulation" className="hover:text-neon-pink transition-colors">SIMULATION</a>
            <a href="#contact" className="hover:text-neon-pink transition-colors">CONTACT</a>
          </div>
          
          <Link to="/login" className="px-6 py-2 rounded-full border border-neon-blue text-neon-blue font-orbitron text-sm hover:bg-neon-blue hover:text-swarm-bg transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)]">
            OPERATOR LOGIN
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
          <Reveal delay="0.2s">
            <h2 className="text-neon-pink font-orbitron text-sm tracking-[0.3em] mb-4">NEXT-GEN TACTICAL DEPLOYMENT</h2>
            <h1 className="text-5xl md:text-7xl font-orbitron font-bold leading-tight mb-6">
              AUTONOMOUS<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue">DRONE SWARMS</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl font-rajdhani mb-10 max-w-lg">
              AI-powered swarm coordination platform. Deploy, monitor, and scale intelligent drone networks with military-grade precision and real-time telemetry.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#features" className="px-8 py-4 rounded-lg bg-gradient-to-r from-neon-purple to-neon-blue font-orbitron font-bold tracking-widest hover:scale-105 transition-transform shadow-[0_0_30px_rgba(157,78,221,0.4)] flex items-center gap-2">
                EXPLORE FEATURES <ChevronRight className="w-5 h-5" />
              </a>
              <Link to="/login" className="px-8 py-4 rounded-lg border border-white/20 bg-white/5 backdrop-blur-md font-orbitron font-bold tracking-widest hover:bg-white/10 transition-colors flex items-center gap-2">
                LIVE DEMO
              </Link>
            </div>
          </Reveal>
          
          <Reveal delay="0.4s" className="relative">
            {/* 3D Drone Mockup */}
            <div className="relative w-full aspect-square animate-float">
              {/* Image from artifacts directory */}
              <img src="/drone-render.png" alt="3D Tactical Drone" className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_50px_rgba(0,240,255,0.4)]" />
              
              {/* Decorative Rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border border-neon-blue/30 rounded-full animate-radar pointer-events-none"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-dashed border-neon-purple/30 rounded-full animate-pulse-slow pointer-events-none"></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <Reveal delay="0.1s" className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-orbitron font-bold mb-4">SYSTEM ARCHITECTURE</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-blue mx-auto"></div>
          </Reveal>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={<LocateFixed className="w-8 h-8 text-neon-blue" />}
              title="Autonomous Navigation"
              desc="Self-healing mesh network with real-time obstacle avoidance and adaptive route planning."
              delay="0.1s"
            />
            <FeatureCard 
              icon={<Network className="w-8 h-8 text-neon-purple" />}
              title="Swarm Coordination"
              desc="Decentralized AI allows hundreds of drones to act as a single, cohesive entity."
              delay="0.2s"
            />
            <FeatureCard 
              icon={<Shield className="w-8 h-8 text-neon-pink" />}
              title="Secure Communication"
              desc="Military-grade AES-256 encryption ensuring zero-trust data uplinks and telemetry."
              delay="0.3s"
            />
            <FeatureCard 
              icon={<Radio className="w-8 h-8 text-neon-blue" />}
              title="Real-Time Tracking"
              desc="Sub-millisecond latency tracking across global operations via satellite edge nodes."
              delay="0.4s"
            />
            <FeatureCard 
              icon={<Battery className="w-8 h-8 text-neon-pink" />}
              title="Predictive RTL"
              desc="Automated Return-To-Launch protocols triggered by dynamic battery threshold algorithms."
              delay="0.5s"
            />
            <FeatureCard 
              icon={<Activity className="w-8 h-8 text-neon-blue" />}
              title="Collision Avoidance"
              desc="Deep-learning LiDAR integration for spatial awareness and immediate hazard evasion."
              delay="0.6s"
            />
            <FeatureCard 
              icon={<Wifi className="w-8 h-8 text-neon-purple" />}
              title="Multi-Band Comms"
              desc="Frequency-hopping spread spectrum across 900MHz, 2.4GHz, and 5.8GHz channels."
              delay="0.7s"
            />
            <FeatureCard 
              icon={<UserPlus className="w-8 h-8 text-neon-pink" />}
              title="Role-Based Access"
              desc="Multi-tier operator provisioning from field technicians to mission commanders."
              delay="0.8s"
            />
          </div>
        </div>
      </section>

      {/* Platform Modules Deep Dive */}
      <section className="py-24 relative overflow-hidden bg-white/[0.02] border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-32">
          
          {/* Module 1 */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal delay="0.1s">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-neon-blue/20 flex items-center justify-center border border-neon-blue/30">
                  <Map className="w-6 h-6 text-neon-blue" />
                </div>
                <h3 className="text-xl font-orbitron text-neon-blue tracking-widest">MODULE 01</h3>
              </div>
              <h2 className="text-3xl md:text-5xl font-orbitron font-bold mb-6">MISSION COMMAND BUILDER</h2>
              <p className="text-gray-400 font-rajdhani text-lg mb-6">
                Architect complex deployment strategies before drones ever leave the ground. Select targeted deployment zones and automatically generate optimized flight paths.
              </p>
              <ul className="space-y-4 font-rajdhani text-gray-300">
                <li className="flex items-center gap-3"><Crosshair className="w-5 h-5 text-neon-blue" /> Pinpoint center coordinates with dynamic radius sizing.</li>
                <li className="flex items-center gap-3"><Layers className="w-5 h-5 text-neon-blue" /> Choose pattern structures: Grid Search, Expanding Spiral, or Perimeter.</li>
                <li className="flex items-center gap-3"><LocateFixed className="w-5 h-5 text-neon-blue" /> Enforce max altitude limitations to comply with tactical airspace.</li>
              </ul>
            </Reveal>
            <Reveal delay="0.3s" className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple opacity-20 blur-[50px] group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="relative glass-panel rounded-xl border border-neon-blue/30 p-6 shadow-2xl overflow-hidden aspect-video flex flex-col justify-center">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="grid grid-cols-2 gap-4 opacity-70">
                  <div className="h-8 bg-white/10 rounded"></div>
                  <div className="h-8 bg-white/10 rounded"></div>
                  <div className="h-8 bg-white/10 rounded"></div>
                  <div className="h-8 bg-white/10 rounded"></div>
                </div>
                <div className="mt-8 h-12 bg-gradient-to-r from-neon-blue to-neon-purple rounded opacity-80"></div>
              </div>
            </Reveal>
          </div>

          {/* Module 2 */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal delay="0.3s" className="order-2 lg:order-1 relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-pink opacity-20 blur-[50px] group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="relative glass-panel rounded-xl border border-neon-purple/30 p-6 shadow-2xl overflow-hidden aspect-video flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="w-3/4 space-y-4">
                  <div className="flex justify-between items-center bg-white/5 p-3 rounded border border-white/10">
                    <span className="font-mono text-neon-purple">DRN-001</span>
                    <span className="text-xs text-white">BATTERY 84%</span>
                    <span className="text-xs text-swarm-green border border-swarm-green px-2 py-1 rounded">ACTIVE</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-3 rounded border border-white/10">
                    <span className="font-mono text-neon-purple">DRN-002</span>
                    <span className="text-xs text-white">BATTERY 15%</span>
                    <span className="text-xs text-swarm-red border border-swarm-red px-2 py-1 rounded">CRITICAL</span>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay="0.1s" className="order-1 lg:order-2">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-neon-purple/20 flex items-center justify-center border border-neon-purple/30">
                  <Activity className="w-6 h-6 text-neon-purple" />
                </div>
                <h3 className="text-xl font-orbitron text-neon-purple tracking-widest">MODULE 02</h3>
              </div>
              <h2 className="text-3xl md:text-5xl font-orbitron font-bold mb-6">FLEET HEALTH & DIAGNOSTICS</h2>
              <p className="text-gray-400 font-rajdhani text-lg mb-6">
                Monitor the vital signs of every single unit in real-time. Instantly identify critical battery levels, offline status, or telemetry loss across the entire drone swarm.
              </p>
              <ul className="space-y-4 font-rajdhani text-gray-300">
                <li className="flex items-center gap-3"><Battery className="w-5 h-5 text-neon-purple" /> Live simulated battery degradation.</li>
                <li className="flex items-center gap-3"><Shield className="w-5 h-5 text-neon-purple" /> Immediate visual alerts for critical anomalies.</li>
                <li className="flex items-center gap-3"><Radio className="w-5 h-5 text-neon-purple" /> Dynamic speed and altitude telemetry tracking.</li>
              </ul>
            </Reveal>
          </div>

          {/* Module 3 */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal delay="0.1s">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-neon-pink/20 flex items-center justify-center border border-neon-pink/30">
                  <BarChart2 className="w-6 h-6 text-neon-pink" />
                </div>
                <h3 className="text-xl font-orbitron text-neon-pink tracking-widest">MODULE 03</h3>
              </div>
              <h2 className="text-3xl md:text-5xl font-orbitron font-bold mb-6">POST-ACTION ANALYTICS</h2>
              <p className="text-gray-400 font-rajdhani text-lg mb-6">
                Comprehensive data review following mission completion. Filter historical missions, review coverage metrics, and export raw data logs.
              </p>
              <ul className="space-y-4 font-rajdhani text-gray-300">
                <li className="flex items-center gap-3"><BarChart2 className="w-5 h-5 text-neon-pink" /> Interactive performance charts highlighting flight times.</li>
                <li className="flex items-center gap-3"><Network className="w-5 h-5 text-neon-pink" /> Calculate total distance traveled by active units.</li>
                <li className="flex items-center gap-3"><MapPin className="w-5 h-5 text-neon-pink" /> Track mission statuses: Completed vs Aborted.</li>
              </ul>
            </Reveal>
            <Reveal delay="0.3s" className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-neon-pink to-neon-blue opacity-20 blur-[50px] group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="relative glass-panel rounded-xl border border-neon-pink/30 p-6 shadow-2xl overflow-hidden aspect-video flex flex-col justify-end">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="flex items-end gap-2 h-32 opacity-80 justify-center">
                  <div className="w-8 bg-neon-blue rounded-t h-1/2"></div>
                  <div className="w-8 bg-neon-pink rounded-t h-3/4"></div>
                  <div className="w-8 bg-neon-purple rounded-t h-full"></div>
                  <div className="w-8 bg-neon-blue rounded-t h-2/3"></div>
                  <div className="w-8 bg-neon-pink rounded-t h-1/4"></div>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </section>

      {/* Live Swarm Simulation */}
      <section id="simulation" className="py-24 relative border-t border-white/5 bg-swarm-panel/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal delay="0.1s">
              <h2 className="text-3xl md:text-5xl font-orbitron font-bold mb-6">COMMAND THE HIVE</h2>
              <p className="text-gray-400 font-rajdhani text-lg mb-8">
                Experience the raw power of the SwarmX Engine. Our tactical HUD provides granular control over individual units while maintaining high-level strategic oversight of the entire swarm.
              </p>
              
              <ul className="space-y-4 font-rajdhani text-lg text-gray-300">
                <li className="flex items-center gap-3"><div className="w-2 h-2 bg-neon-blue rounded-full shadow-[0_0_10px_#00f0ff]"></div> Dynamic Geo-Fencing</li>
                <li className="flex items-center gap-3"><div className="w-2 h-2 bg-neon-purple rounded-full shadow-[0_0_10px_#9d4edd]"></div> Thermal & LiDAR Integration</li>
                <li className="flex items-center gap-3"><div className="w-2 h-2 bg-neon-pink rounded-full shadow-[0_0_10px_#ff007f]"></div> Automated Return-to-Launch</li>
              </ul>
              
              <Link to="/login" className="mt-10 inline-flex px-6 py-3 border border-neon-purple text-neon-purple font-orbitron hover:bg-neon-purple hover:text-white transition-all shadow-[0_0_20px_rgba(157,78,221,0.2)]">
                LAUNCH SIMULATION ENGINE
              </Link>
            </Reveal>
            
            <Reveal delay="0.3s" className="relative h-[400px] bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] p-4 flex flex-col">
              {/* Mock HUD */}
              <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
                <span className="font-orbitron text-xs text-neon-blue">SWARM-NET // ONLINE</span>
                <span className="font-mono text-xs text-neon-pink animate-pulse">REC</span>
              </div>
              
              <div className="flex-1 relative border border-white/5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 bg-gradient-to-t from-swarm-bg to-transparent opacity-80"></div>
                 {/* Radar rings */}
                 <div className="w-64 h-64 border border-neon-blue/20 rounded-full flex items-center justify-center">
                    <div className="w-48 h-48 border border-neon-blue/40 rounded-full flex items-center justify-center">
                       <div className="w-32 h-32 border border-neon-blue/60 rounded-full relative">
                         {/* Spinning sweeping line */}
                         <div className="absolute top-1/2 left-1/2 w-1/2 h-[2px] bg-gradient-to-r from-transparent to-neon-blue origin-left animate-radar"></div>
                       </div>
                    </div>
                 </div>
                 
                 {/* Mock Drones */}
                 <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-neon-green rounded-full shadow-[0_0_10px_#39ff14] animate-pulse"></div>
                 <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-neon-green rounded-full shadow-[0_0_10px_#39ff14] animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                 <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-neon-green rounded-full shadow-[0_0_10px_#39ff14] animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal delay="0.1s" className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-orbitron font-bold mb-4">INITIATE UPLINK</h2>
            <p className="text-gray-400 font-rajdhani">Contact our deployment specialists for enterprise licensing.</p>
          </Reveal>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Reveal delay="0.1s" className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-md text-center hover:border-neon-purple/50 transition-colors">
              <div className="w-12 h-12 bg-neon-purple/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-neon-purple" />
              </div>
              <h3 className="font-orbitron mb-2">COMMUNICATIONS</h3>
              <p className="text-gray-400 font-mono text-sm">command@swarmx.dev</p>
            </Reveal>
            
            <Reveal delay="0.2s" className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-md text-center hover:border-neon-blue/50 transition-colors">
              <div className="w-12 h-12 bg-neon-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-neon-blue" />
              </div>
              <h3 className="font-orbitron mb-2">HQ COORDINATES</h3>
              <p className="text-gray-400 font-mono text-sm">Silicon Valley, CA<br/>Sector 7G</p>
            </Reveal>
            
            <Reveal delay="0.3s" className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-md text-center hover:border-neon-pink/50 transition-colors">
              <div className="w-12 h-12 bg-neon-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-neon-pink" />
              </div>
              <h3 className="font-orbitron mb-2">SECURE LINE</h3>
              <p className="text-gray-400 font-mono text-sm">+1 (800) 555-SWARM</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10 text-center">
        <p className="font-orbitron text-gray-600 text-xs tracking-widest">
          &copy; 2026 SWARMX TECHNOLOGIES. ALL RIGHTS RESERVED.
        </p>
      </footer>
      
    </div>
  );
}

function FeatureCard({ icon, title, desc, delay }) {
  return (
    <Reveal delay={delay} className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md hover:-translate-y-2 hover:border-neon-blue/50 hover:shadow-[0_10px_30px_rgba(0,240,255,0.1)] transition-all duration-300">
      <div className="mb-6">{icon}</div>
      <h3 className="text-xl font-orbitron font-bold mb-3">{title}</h3>
      <p className="text-gray-400 font-rajdhani">{desc}</p>
    </Reveal>
  );
}
