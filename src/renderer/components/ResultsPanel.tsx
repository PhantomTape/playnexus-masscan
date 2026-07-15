import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <div className="empty-state">
          <div className="empty-icon">🚀</div>
          <h3>Ready for Ultra-Fast Scan</h3>
          <p>Configure and start a masscan to see results</p>
        </div>
      </div>
    );
  }

  const totalHosts = result.hosts?.length || 0;
  const totalPorts = result.hosts?.reduce((sum: number, h: any) => sum + (h.ports?.length || 0), 0) || 0;

  return (
    <div className="results-panel glass-panel">
      <div className="results-header">
        <h2 className="panel-title">Masscan Results</h2>
        <div className="scan-info">
          <span className="info-item">
            <span className="info-label">Target:</span>
            <span className="info-value">{result.target}</span>
          </span>
          <span className="info-item">
            <span className="info-label">Ports:</span>
            <span className="info-value">{result.ports}</span>
          </span>
          <span className="info-item">
            <span className="info-label">Rate:</span>
            <span className="info-value">{result.rate} pps</span>
          </span>
          {result.packetsPerSecond && (
            <span className="info-item">
              <span className="info-label">Speed:</span>
              <span className="info-value">{result.packetsPerSecond.toFixed(0)} pps</span>
            </span>
          )}
          <span className="info-item">
            <span className="info-label">Hosts:</span>
            <span className="info-value">{totalHosts}</span>
          </span>
          <span className="info-item">
            <span className="info-label">Open Ports:</span>
            <span className="info-value">{totalPorts}</span>
          </span>
          {result.duration && (
            <span className="info-item">
              <span className="info-label">Duration:</span>
              <span className="info-value">{(result.duration / 1000).toFixed(2)}s</span>
            </span>
          )}
        </div>
      </div>

      <div className="results-content">
        {result.hosts && result.hosts.length > 0 ? (
          <div className="hosts-list">
            {result.hosts.map((host: any, index: number) => (
              <div key={index} className="host-card glass-card">
                <div className="host-header">
                  <div className="host-ip">
                    <span className="ip-address">{host.ip}</span>
                  </div>
                  <div className="host-port-count">{host.ports?.length || 0} ports</div>
                </div>
                {host.ports && host.ports.length > 0 && (
                  <div className="ports-section">
                    <div className="ports-grid">
                      {host.ports.map((port: any, pIndex: number) => (
                        <div key={pIndex} className="port-item">
                          <div className="port-number">{port.port}/{port.protocol}</div>
                          <div className="port-state">{port.state}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No Hosts Found</h3>
            <p>The scan completed but no open ports were discovered</p>
          </div>
        )}
      </div>
    </div>
  );
};

