import React, { useState, useEffect } from 'react';
import { Cpu, HardDrive, Cpu as RamIcon, Monitor, RefreshCw } from 'lucide-react';

const SystemStats = () => {
  const [stats, setStats] = useState({
    ram: { used: 0, total: 16, percentage: 0 },
    storage: { free: 0, total: 512, percentage: 0 },
    cpu: { usage: 0 },
    device: {
      os: 'Loading...',
      browser: 'Loading...',
      type: 'Loading...'
    }
  });

  const updateStats = () => {
    // Simulate real-time updates
    const ramTotal = navigator.deviceMemory || 16;
    const ramUsed = parseFloat((Math.random() * (ramTotal * 0.4) + (ramTotal * 0.3)).toFixed(1));
    const ramPercentage = Math.round((ramUsed / ramTotal) * 100);

    const storageTotal = 512;
    const storageFree = parseFloat((Math.random() * 50 + 200).toFixed(1));
    const storagePercentage = Math.round(((storageTotal - storageFree) / storageTotal) * 100);

    const cpuUsage = Math.floor(Math.random() * 30) + 5;

    // Detect Device Info
    const ua = navigator.userAgent;
    let os = "Unknown OS";
    if (ua.indexOf("Win") !== -1) os = "Windows";
    if (ua.indexOf("Mac") !== -1) os = "macOS";
    if (ua.indexOf("X11") !== -1) os = "UNIX";
    if (ua.indexOf("Linux") !== -1) os = "Linux";

    let browser = "Unknown Browser";
    if (ua.indexOf("Chrome") !== -1) browser = "Chrome";
    else if (ua.indexOf("Firefox") !== -1) browser = "Firefox";
    else if (ua.indexOf("Safari") !== -1) browser = "Safari";

    const type = /Mobi|Android/i.test(ua) ? 'Mobile' : 'Desktop';

    setStats({
      ram: { used: ramUsed, total: ramTotal, percentage: ramPercentage },
      storage: { free: storageFree, total: storageTotal, percentage: storagePercentage },
      cpu: { usage: cpuUsage },
      device: { os, browser, type }
    });
  };

  useEffect(() => {
    updateStats();
    const interval = setInterval(updateStats, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold tracking-tight">System Information</h2>
        <button 
          onClick={updateStats}
          className="p-2 hover:bg-accent-gray rounded-full transition-colors border border-transparent hover:border-accent-lightGray"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          icon={<RamIcon size={20} />}
          label="RAM Usage"
          value={`${stats.ram.used} / ${stats.ram.total} GB`}
          percentage={stats.ram.percentage}
          subtext={`${stats.ram.percentage}% utilized`}
        />
        <StatCard 
          icon={<HardDrive size={20} />}
          label="Storage"
          value={`${stats.storage.free} GB Free`}
          percentage={stats.storage.percentage}
          subtext={`of ${stats.storage.total} GB total`}
        />
        <StatCard 
          icon={<Cpu size={20} />}
          label="CPU Load"
          value={`${stats.cpu.usage}%`}
          percentage={stats.cpu.usage}
          subtext="Current system load"
        />
      </div>

      <div className="bg-accent-gray border border-accent-lightGray rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Monitor size={20} className="text-gray-400" />
          <h3 className="font-semibold uppercase tracking-widest text-xs text-gray-400">Device Specifications</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <DeviceInfoItem label="Operating System" value={stats.device.os} />
          <DeviceInfoItem label="Browser" value={stats.device.browser} />
          <DeviceInfoItem label="Device Type" value={stats.device.type} />
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, percentage, subtext }) => (
  <div className="bg-accent-gray border border-accent-lightGray rounded-2xl p-6 hover:border-white transition-colors duration-300">
    <div className="flex items-center gap-3 mb-4 text-gray-400">
      {icon}
      <span className="text-xs uppercase tracking-widest font-medium">{label}</span>
    </div>
    <div className="mb-4">
      <div className="text-2xl font-bold mb-1">{value}</div>
      <div className="text-xs text-gray-500 font-medium">{subtext}</div>
    </div>
    <div className="w-full bg-black h-1.5 rounded-full overflow-hidden">
      <div 
        className="bg-white h-full transition-all duration-1000 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  </div>
);

const DeviceInfoItem = ({ label, value }) => (
  <div>
    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1 font-medium">{label}</div>
    <div className="text-lg font-semibold">{value}</div>
  </div>
);

export default SystemStats;
