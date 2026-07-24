import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Fingerprint, ArrowLeft } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auto-fill for demo purposes
  useEffect(() => {
    setUsername('commander');
    setPassword('admin123');
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      // Validate against provisioned operators in localStorage
      const storedOperators = JSON.parse(localStorage.getItem('swarmops_operators')) || [];
      const defaultOperator = { id: 'commander', code: 'admin123', name: 'Cmdr. Shepard', role: 'MISSION COMMANDER' };
      const allOperators = [defaultOperator, ...storedOperators];

      const validUser = allOperators.find(op => op.id === username && op.code === password);

      if (validUser) {
        localStorage.setItem('swarmops_auth', 'true');
        localStorage.setItem('swarmops_user_id', validUser.id);
        localStorage.setItem('swarmops_user_name', validUser.name);
        localStorage.setItem('swarmops_user_role', validUser.role);
        navigate('/dashboard');
      } else {
        setError('Invalid credentials. Access Denied.');
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-swarm-bg relative overflow-hidden">
      <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-swarm-blue hover:text-white transition-colors font-orbitron text-sm z-20 hover:scale-105 duration-300">
        <ArrowLeft className="w-4 h-4" />
        RETURN TO HOME
      </Link>

      {/* Animated Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-swarm-blue rounded-full animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-swarm-blue border-dashed rounded-full" style={{ animation: 'radar 20s linear infinite' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-swarm-blue rounded-full animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="z-10 w-full max-w-md p-8 glass-panel hud-border rounded relative">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full border-2 border-swarm-blue flex items-center justify-center mb-4 bg-swarm-blue-dim shadow-[0_0_20px_rgba(0,212,255,0.4)]">
            <Shield className="text-swarm-blue w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-glow-blue text-white font-orbitron">SwarmOps</h1>
          <p className="text-gray-400 font-rajdhani tracking-widest mt-2">SECURE UPLINK ESTABLISHMENT</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="p-3 bg-swarm-red-dim border border-swarm-red text-swarm-red text-sm font-medium animate-pulse">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-orbitron text-swarm-blue mb-2 tracking-wider">OPERATOR ID</label>
            <input
              type="text"
              className="w-full bg-swarm-bg border border-swarm-panel-light px-4 py-3 text-white focus:outline-none focus:border-swarm-blue transition-colors font-mono"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-orbitron text-swarm-blue mb-2 tracking-wider">AUTHORIZATION CODE</label>
            <input
              type="password"
              className="w-full bg-swarm-bg border border-swarm-panel-light px-4 py-3 text-white focus:outline-none focus:border-swarm-blue transition-colors font-mono"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-swarm-blue/10 border border-swarm-blue text-swarm-blue hover:bg-swarm-blue hover:text-swarm-bg transition-all duration-300 font-orbitron font-bold tracking-widest flex items-center justify-center gap-2 group"
          >
            {loading ? (
              <span className="animate-pulse">AUTHENTICATING...</span>
            ) : (
              <>
                <Fingerprint className="w-5 h-5 group-hover:animate-pulse" />
                <span>INITIATE UPLINK</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
