import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, ArrowDown, ArrowUp, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SpeedTest = ({ onComplete }) => {
  const [testing, setTesting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('idle'); // idle, ping, download, upload, complete
  const [results, setResults] = useState({
    download: 0,
    upload: 0,
    ping: 0
  });

  const runTest = async () => {
    setTesting(true);
    setPhase('ping');
    setProgress(0);

    // Simulate Ping
    for (let i = 0; i <= 100; i += 10) {
      setProgress(i);
      await new Promise(r => setTimeout(r, 100));
    }
    const ping = Math.floor(Math.random() * 50) + 10;
    setResults(prev => ({ ...prev, ping }));
    
    // Simulate Download
    setPhase('download');
    setProgress(0);
    for (let i = 0; i <= 100; i += 5) {
      setProgress(i);
      setResults(prev => ({ 
        ...prev, 
        download: parseFloat((Math.random() * 50 + 200).toFixed(1)) 
      }));
      await new Promise(r => setTimeout(r, 150));
    }
    const finalDownload = parseFloat((Math.random() * 100 + 400).toFixed(1));
    setResults(prev => ({ ...prev, download: finalDownload }));

    // Simulate Upload
    setPhase('upload');
    setProgress(0);
    for (let i = 0; i <= 100; i += 5) {
      setProgress(i);
      setResults(prev => ({ 
        ...prev, 
        upload: parseFloat((Math.random() * 20 + 50).toFixed(1)) 
      }));
      await new Promise(r => setTimeout(r, 150));
    }
    const finalUpload = parseFloat((Math.random() * 30 + 80).toFixed(1));
    const finalResults = { download: finalDownload, upload: finalUpload, ping };
    setResults(finalResults);
    
    setPhase('complete');
    setTesting(false);
    if (onComplete) onComplete(finalResults);
  };

  return (
    <div className="bg-accent-gray border border-accent-lightGray p-8 rounded-2xl shadow-2xl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold tracking-tight">Wi-Fi Speed Tracker</h2>
        {phase === 'complete' && (
          <button 
            onClick={runTest}
            className="p-2 hover:bg-accent-lightGray rounded-full transition-colors"
          >
            <RotateCcw size={20} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <ResultCard 
          icon={<ArrowDown className="text-white" size={24} />}
          label="Download"
          value={results.download}
          unit="Mbps"
          active={phase === 'download'}
        />
        <ResultCard 
          icon={<ArrowUp className="text-white" size={24} />}
          label="Upload"
          value={results.upload}
          unit="Mbps"
          active={phase === 'upload'}
        />
        <ResultCard 
          icon={<Zap className="text-white" size={24} />}
          label="Ping"
          value={results.ping}
          unit="ms"
          active={phase === 'ping'}
        />
      </div>

      <div className="relative flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {!testing && phase !== 'complete' ? (
            <motion.button
              key="start-btn"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={runTest}
              className="group relative flex items-center justify-center w-32 h-32 rounded-full border-2 border-white hover:bg-white hover:text-black transition-all duration-300"
            >
              <Play size={40} className="ml-2 group-hover:scale-110 transition-transform" />
              <span className="absolute -bottom-10 font-medium text-sm tracking-widest uppercase">Start Test</span>
            </motion.button>
          ) : (
            <div className="relative w-48 h-48 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  className="text-accent-lightGray"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray="552.92"
                  initial={{ strokeDashoffset: 552.92 }}
                  animate={{ strokeDashoffset: 552.92 - (552.92 * progress) / 100 }}
                  className="text-white"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-bold">{progress}%</span>
                <span className="text-xs uppercase tracking-widest text-gray-400 mt-1">{phase}ing</span>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const ResultCard = ({ icon, label, value, unit, active }) => (
  <div className={`flex flex-col p-6 rounded-xl border transition-all duration-500 ${active ? 'border-white bg-accent-lightGray scale-105 shadow-lg' : 'border-accent-lightGray bg-black/50'}`}>
    <div className="flex items-center gap-3 mb-4 text-gray-400">
      {icon}
      <span className="text-xs uppercase tracking-widest font-medium">{label}</span>
    </div>
    <div className="flex items-baseline gap-2">
      <span className="text-5xl font-bold tabular-nums tracking-tighter">{value}</span>
      <span className="text-sm text-gray-500 font-medium">{unit}</span>
    </div>
  </div>
);

export default SpeedTest;
