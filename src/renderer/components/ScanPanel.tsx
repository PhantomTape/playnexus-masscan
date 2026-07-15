import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('192.168.1.0/24');
  const [ports, setPorts] = useState('80,443,8080');
  const [rate, setRate] = useState(1000);
  const [maxRate, setMaxRate] = useState(10000);
  const [wait, setWait] = useState(10);
  const [retries, setRetries] = useState(3);
  const [banner, setBanner] = useState(false);
  const [ping, setPing] = useState(true);
  const [exclude, setExclude] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        ports,
        rate,
        maxRate,
        wait,
        retries,
        banner,
        ping,
        exclude: exclude || undefined
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">Masscan Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target (IP/CIDR)</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="192.168.1.0/24" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Ports</label>
          <input type="text" value={ports} onChange={(e) => setPorts(e.target.value)} placeholder="80,443,8080 or 1-1000" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Rate: {rate} packets/sec</label>
          <input type="range" min="100" max="10000" step="100" value={rate} onChange={(e) => setRate(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Max Rate: {maxRate} packets/sec</label>
          <input type="range" min="1000" max="100000" step="1000" value={maxRate} onChange={(e) => setMaxRate(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Wait: {wait} seconds</label>
          <input type="range" min="0" max="60" value={wait} onChange={(e) => setWait(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Retries: {retries}</label>
          <input type="range" min="0" max="10" value={retries} onChange={(e) => setRetries(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Exclude (optional)</label>
          <input type="text" value={exclude} onChange={(e) => setExclude(e.target.value)} placeholder="192.168.1.1" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" checked={banner} onChange={(e) => setBanner(e.target.checked)} disabled={isScanning} className="neon-checkbox" />
            <span>Banner Grabbing</span>
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" checked={ping} onChange={(e) => setPing(e.target.checked)} disabled={isScanning} className="neon-checkbox" />
            <span>Ping Scan</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start Masscan'}
        </button>
      </form>
    </div>
  );
};

