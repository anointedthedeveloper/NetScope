import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu, X, Bell, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children, activeTab, setActiveTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-6 border-b border-accent-lightGray sticky top-0 bg-black z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <Zap size={18} className="text-black" />
          </div>
          <h1 className="text-lg font-bold tracking-tighter uppercase">NetScope</h1>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar Desktop */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed inset-0 bg-black z-50 md:hidden p-6 pt-24"
          >
            <button 
              className="absolute top-6 right-6"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            <nav className="space-y-4">
              {['overview', 'performance', 'system', 'info'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left text-3xl font-bold uppercase tracking-tight ${
                    activeTab === tab ? 'text-white' : 'text-gray-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="md:ml-64 p-6 md:p-12 max-w-7xl mx-auto">
        <header className="hidden md:flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h1>
            <p className="text-gray-400 font-medium">Monitoring your system and network in real-time.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-3 bg-accent-gray border border-accent-lightGray rounded-xl hover:border-white transition-colors">
              <Bell size={20} />
            </button>
            <div className="w-12 h-12 rounded-full border-2 border-accent-lightGray p-1">
              <div className="w-full h-full bg-white rounded-full"></div>
            </div>
          </div>
        </header>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};

export default Layout;
