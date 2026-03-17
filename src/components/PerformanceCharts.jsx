import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const PerformanceCharts = ({ networkData = [] }) => {
  const [ramHistory, setRamHistory] = useState([]);

  useEffect(() => {
    // Generate some initial data
    const initialData = Array.from({ length: 20 }, (_, i) => ({
      time: i,
      usage: Math.floor(Math.random() * 20) + 40
    }));
    setRamHistory(initialData);

    const interval = setInterval(() => {
      setRamHistory(prev => {
        const newData = [...prev.slice(1), {
          time: prev[prev.length - 1].time + 1,
          usage: Math.floor(Math.random() * 20) + 40
        }];
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
      <div className="bg-accent-gray border border-accent-lightGray rounded-2xl p-6">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-6">RAM Usage Over Time</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ramHistory}>
              <defs>
                <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffffff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
              <XAxis dataKey="time" hide />
              <YAxis domain={[0, 100]} stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area 
                type="monotone" 
                dataKey="usage" 
                stroke="#ffffff" 
                fillOpacity={1} 
                fill="url(#colorUsage)" 
                strokeWidth={2}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-accent-gray border border-accent-lightGray rounded-2xl p-6">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-6">Network Speed History</h3>
        <div className="h-64 w-full">
          {networkData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={networkData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="timestamp" hide />
                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="download" 
                  stroke="#ffffff" 
                  strokeWidth={2} 
                  dot={{ r: 4, fill: '#fff' }} 
                  activeDot={{ r: 6 }} 
                  name="Download (Mbps)"
                />
                <Line 
                  type="monotone" 
                  dataKey="upload" 
                  stroke="#666666" 
                  strokeWidth={2} 
                  dot={{ r: 4, fill: '#666' }} 
                  activeDot={{ r: 6 }} 
                  name="Upload (Mbps)"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 text-sm">
              Run a speed test to see history
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PerformanceCharts;
