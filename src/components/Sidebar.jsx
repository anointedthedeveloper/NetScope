import React from 'react';
import { LayoutDashboard, Zap, Cpu, Info, Github } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={20} /> },
    { id: 'performance', label: 'Performance', icon: <Zap size={20} /> },
    { id: 'system', label: 'System Stats', icon: <Cpu size={20} /> },
    { id: 'info', label: 'Device Info', icon: <Info size={20} /> },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-black border-r border-accent-lightGray hidden md:flex flex-col p-6 z-50">
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
          <Zap size={18} className="text-black" />
        </div>
        <h1 className="text-xl font-bold tracking-tighter uppercase">NetScope</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === item.id 
                ? 'bg-white text-black font-semibold' 
                : 'text-gray-400 hover:text-white hover:bg-accent-gray'
            }`}
          >
            {item.icon}
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto">
        <a 
          href="https://github.com/anointedthedeveloper/NetScope" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-white transition-colors"
        >
          <Github size={18} />
          <span className="text-sm font-medium">Source Code</span>
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
