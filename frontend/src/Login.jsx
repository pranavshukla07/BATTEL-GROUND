import React, { useState, useEffect } from 'react';
import { Lock, Shield, Radio, ChevronRight, Activity, Terminal } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  const [credentials, setCredentials] = useState({ id: 'IA-MAJOR-RAJ', key: '********' });

  const authLogs = [
    'ESTABLISHING ENCRYPTED LINK...',
    'ACQUIRING NAVIC SATELLITE LOCK...',
    'VERIFYING OFFICER BIOMETRICS...',
    'IA-SECURE-SOCKETS HANDSHAKE...',
    'ACCESS GRANTED: WELCOME MAJOR.'
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setIsAuthenticating(true);
    
    let currentProgress = 0;
    let logIndex = 0;

    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => onLogin(), 800);
      }
      setProgress(currentProgress);

      if (logIndex < authLogs.length && currentProgress > (logIndex + 1) * 20) {
        setLogs(prev => [...prev, authLogs[logIndex]]);
        logIndex++;
      }
    }, 300);
  };

  return (
    <div className="login-screen">
      <div className="scanline"></div>
      
      {/* Background Ambience */}
      <div className="bg-grid"></div>
      <div className="tactical-vignette"></div>

      {/* Corporate/Military Branding */}
      <div className="absolute top-12 left-0 right-0 text-center animate-pulse opacity-60">
        <div className="text-amber-500 font-bold tracking-[0.8em] text-xs mb-2">ADGPI - INDIAN ARMY</div>
        <div className="text-white text-3xl font-bold tracking-[0.4em] italic uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          STA-CENTER // SECTOR 7-NW
        </div>
      </div>

      <div className={`login-card glass-panel ${isAuthenticating ? 'authenticating' : ''}`}>
        <div className="panel-accent top-left"></div>
        <div className="panel-accent bottom-right"></div>

        <div className="login-header">
          <Shield className="text-cyan-500 animate-pulse" size={24} />
          <h2 className="tracking-[0.3em] font-bold uppercase">SECURE AUTHORIZATION</h2>
        </div>

        {!isAuthenticating ? (
          <form className="login-form" onSubmit={handleLogin}>
            <div className="input-group">
              <label>OFFICER TACTICAL ID</label>
              <div className="input-wrapper">
                <input 
                  type="text" 
                  value={credentials.id}
                  onChange={(e) => setCredentials({...credentials, id: e.target.value})}
                  className="tactical-input"
                  placeholder="IA-ID-XXXXX"
                />
              </div>
            </div>

            <div className="input-group">
              <label>OPERATIONAL CRYPT-KEY</label>
              <div className="input-wrapper">
                <input 
                  type="password" 
                  value={credentials.key}
                  onChange={(e) => setCredentials({...credentials, key: e.target.value})}
                  className="tactical-input"
                  placeholder="●●●●●●●●●●"
                />
              </div>
            </div>

            <div className="disclaimer-box">
              <Activity size={14} className="text-amber-500 mb-1" />
              <p>WARNING: UNAUTHORIZED ACCESS TO STA-CENTER NW IS PUNISHABLE UNDER IA MILITARY CODE SECTION 42. UPLINK TRACKING IS ACTIVE.</p>
            </div>

            <button type="submit" className="auth-button">
              <span>INITIATE UPLINK</span>
              <ChevronRight size={18} />
            </button>
          </form>
        ) : (
          <div className="auth-sequence">
            <div className="auth-status-bar">
              <div className="flex justify-between text-[10px] mb-2 text-cyan-400">
                <span className="flex items-center gap-1"><Radio size={10} className="animate-ping" /> SYNCING NAVIC HUB...</span>
                <span>{progress}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progress}%` }}></div>
              </div>
            </div>

            <div className="auth-logs">
              {logs.map((log, i) => (
                <div key={i} className="log-entry">
                  <span className="text-cyan-500 mr-2">{'>'}</span>
                  {log}
                </div>
              ))}
            </div>
            
            <div className="terminal-cursor"></div>
          </div>
        )}
      </div>

      {/* Footer Decals */}
      <div className="absolute bottom-10 left-10 opacity-30 flex gap-12 font-mono text-[10px]">
        <div>
          <div className="text-cyan-500">UPLINK_STRENGTH</div>
          <div>98.42% (STABLE)</div>
        </div>
        <div>
          <div className="text-cyan-500">NODE_ENCRYPTION</div>
          <div>IA-AES-256-R</div>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 opacity-30 text-right font-mono text-[10px]">
        <div className="text-cyan-500">OPERATIONAL_REGION</div>
        <div>RAJASTHAN SECTOR 7G</div>
      </div>
    </div>
  );
};

export default Login;
