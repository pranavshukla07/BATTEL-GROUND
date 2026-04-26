import React, { useState, useEffect, useRef } from 'react';
import { Shield, Radio, Target, Activity, Zap, HardDrive, Compass, Lock, Eye, AlertTriangle } from 'lucide-react';
import Login from './Login';

const Dashboard = () => {
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({
    threatLevel: 'LOW',
    detections: 0,
    droneCount: 0,
    uptime: '00:00:00',
  });
  const [wsStatus, setWsStatus] = useState('OFFLINE');
  const scrollRef = useRef(null);

  useEffect(() => {
    // Try to connect to WebSocket
    // In a real environment, this would be a live link. 
    // Here we'll simulate the link status for the UI.
    const timer = setTimeout(() => setWsStatus('ONLINE'), 1000);
    addLog('LINK ESTABLISHED TO AI ENGINE');
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const addLog = (msg, alert = false) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev.slice(-49), { timestamp, msg, alert }]);
  };

  return (
    <div className="tactical-container animate-fadeIn">
      {/* Header */}
      <div className="header-bar glass-panel">
        <div style={{ marginLeft: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Shield color={stats.threatLevel === 'CRITICAL' ? '#ef4444' : '#06b6d4'} />
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>ABSS v2.43</span>
          <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>CLASSIFIED // TOP SECRET</span>
        </div>
        <div style={{ marginRight: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ color: wsStatus === 'ONLINE' ? '#10b981' : '#ef4444', fontSize: '0.7rem' }}>
            LINK: {wsStatus}
          </div>
          <div style={{ opacity: 0.5, fontSize: '0.7rem' }}>REGION: 43.12N, 12.42E</div>
        </div>
      </div>

      {/* Sidebar Left - Assets & Control */}
      <div className="sidebar-left glass-panel">
        <div className="panel-header">SENSORS</div>
        <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="stat-card">
            <div className="stat-label flex gap-1"><Eye size={12}/> AI OPTICAL-01</div>
            <div className="stat-value">ACTIVE</div>
          </div>
          <div className="stat-card">
            <div className="stat-label flex gap-1"><Compass size={12}/> GPS MODULE</div>
            <div className="stat-value">LOCKED</div>
          </div>
          <div className="stat-card">
            <div className="stat-label flex gap-1"><Radio size={12}/> SIGNAL JAMMER</div>
            <div className="stat-value" style={{color: '#94a3b8'}}>STANDBY</div>
          </div>
        </div>
        <div className="panel-header" style={{marginTop: 'auto'}}>TARGETING</div>
        <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button style={{background: 'rgba(6, 182, 212, 0.2)', border: '1px solid var(--accent-primary)', color: 'white', padding: '0.5rem', fontSize: '0.7rem', cursor: 'pointer'}}>ENGAGE DEFENSE</button>
          <button style={{background: 'rgba(239, 68, 68, 0.2)', border: '1px solid var(--accent-alert)', color: 'white', padding: '0.5rem', fontSize: '0.7rem', cursor: 'pointer'}}>SCRAMBLE DRONES</button>
        </div>
      </div>

      {/* Main Feed */}
      <div className="main-feed glass-panel">
        <img 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200&h=800" 
          alt="Battlefield Feed" 
          className="video-element opacity-50 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-blue-900/10 pointer-events-none"></div>
        {stats.threatLevel === 'CRITICAL' && (
          <div style={{position: 'absolute', top: 20, right: 20, color: '#ef4444'}} className="pulse">
            <AlertTriangle size={64}/>
          </div>
        )}
      </div>

      {/* Sidebar Right - Event Log */}
      <div className="sidebar-right glass-panel">
        <div className="panel-header">COMMUNICATION // EVENT LOG</div>
        <div className="event-log" ref={scrollRef}>
          {logs.map((log, i) => (
            <div key={i} className={`log-entry ${log.alert ? 'alert' : ''}`}>
               [{log.timestamp}] {log.msg}
            </div>
          ))}
        </div>
      </div>

      {/* Footer - Analytics */}
      <div className="footer-bar glass-panel">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">TOTAL DETECTIONS</div>
            <div className="stat-value">{stats.detections}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">DRONE THREATS</div>
            <div className="stat-value" style={{color: stats.droneCount > 0 ? '#ef4444' : '#10b981'}}>
              {stats.droneCount > 0 ? stats.droneCount : 'NONE'}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">THREAT LEVEL</div>
            <div className="stat-value" style={{color: stats.threatLevel === 'CRITICAL' ? '#ef4444' : '#06b6d4'}}>
              {stats.threatLevel}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">LOCAL CLOCK</div>
            <div className="stat-value">{new Date().toLocaleTimeString()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {!isLoggedIn ? (
        <Login onLogin={() => setIsLoggedIn(true)} />
      ) : (
        <Dashboard />
      )}
    </>
  );
};

export default App;
