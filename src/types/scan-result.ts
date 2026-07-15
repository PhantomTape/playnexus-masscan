export interface MasscanResult {
  id: string;
  target: string;
  ports: string;
  rate: number;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  hosts: MasscanHost[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  packetsPerSecond?: number;
  error?: string;
}

export interface MasscanHost {
  ip: string;
  ports: MasscanPort[];
  timestamp: Date;
}

export interface MasscanPort {
  port: number;
  protocol: 'tcp' | 'udp';
  state: 'open' | 'closed';
}

export interface MasscanOptions {
  target: string;
  ports: string;
  rate?: number;
  maxRate?: number;
  wait?: number;
  retries?: number;
  banner?: boolean;
  ping?: boolean;
  exclude?: string;
  excludeFile?: string;
  adapter?: string;
  adapterIp?: string;
  adapterPort?: string;
  shard?: string;
  seed?: number;
}

