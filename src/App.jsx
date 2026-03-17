import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import SpeedTest from './components/SpeedTest';
import SystemStats from './components/SystemStats';
import PerformanceCharts from './components/PerformanceCharts';
import { motion } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [networkHistory, setNetworkHistory] = useState(() => {
    const saved = localStorage.getItem('netscope_history');
    return saved ? JSON.parse(saved) : [];
  });

  const handleSpeedTestComplete = (results) => {
    const newResult = {
      ...results,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    const updatedHistory = [...networkHistory, newResult].slice(-10);
    setNetworkHistory(updatedHistory);
    localStorage.setItem('netscope_history', JSON.stringify(updatedHistory));
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="space-y-12">
        {activeTab === 'overview' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="grid grid-cols-1 gap-12"
          >
            <SpeedTest onComplete={handleSpeedTestComplete} />
            <SystemStats />
            <PerformanceCharts networkData={networkHistory} />
          </motion.div>
        )}

        {activeTab === 'performance' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
          >
            <h2 className="text-2xl font-bold mb-6">Real-time Performance</h2>
            <PerformanceCharts networkData={networkHistory} />
            <div className="mt-12">
              <SystemStats />
            </div>
          </motion.div>
        )}

        {activeTab === 'system' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
          >
            <SystemStats />
          </motion.div>
        )}

        {activeTab === 'info' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="bg-accent-gray border border-accent-lightGray rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold mb-8">Detailed Device Information</h2>
            <div className="space-y-8">
              <InfoRow label="Platform" value={navigator.platform} />
              <InfoRow label="Cores" value={navigator.hardwareConcurrency || 'N/A'} />
              <InfoRow label="Memory" value={`${navigator.deviceMemory || 'N/A'} GB`} />
              <InfoRow label="Language" value={navigator.language} />
              <InfoRow label="Cookies Enabled" value={navigator.cookieEnabled ? 'Yes' : 'No'} />
              <InfoRow label="Connection Type" value={navigator.connection?.type || 'N/A'} />
              <InfoRow label="Downlink" value={`${navigator.connection?.downlink || 'N/A'} Mbps`} />
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}

const InfoRow = ({ label, value }) => (
  <div className="flex justify-between items-center border-b border-accent-lightGray pb-4 last:border-0">
    <span className="text-gray-400 font-medium uppercase tracking-widest text-xs">{label}</span>
    <span className="text-lg font-semibold">{value}</span>
  </div>
);

export default App;
