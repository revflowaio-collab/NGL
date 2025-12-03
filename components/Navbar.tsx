import React from 'react';
import { NavItem, ViewState } from '../types';
import { Icons } from '../constants';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const navItems: NavItem[] = [
    { id: ViewState.FEED, label: 'Discover', icon: <Icons.Home /> },
    { id: ViewState.TALENT, label: 'Talent', icon: <Icons.Users /> },
    { id: ViewState.JOBS, label: 'Jobs', icon: <Icons.Briefcase /> },
  ];

  return (
    <>
      {/* DESKTOP SIDEBAR - RIGHT SIDE */}
      <nav className="hidden md:flex flex-col fixed top-0 right-0 h-screen w-72 bg-dark-950/80 backdrop-blur-2xl border-l border-white/5 p-8 z-50">
        {/* Logo Section */}
        <div className="flex items-center gap-3 mb-12 cursor-pointer group" onClick={() => setView(ViewState.FEED)}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <div>
            <h1 className="text-white font-bold text-xl tracking-tight leading-none">Synapse</h1>
            <p className="text-brand-400 text-xs font-medium tracking-wider uppercase mt-1">AI Network</p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 space-y-4">
          <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest px-3 mb-4">Menu</h3>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group
                ${currentView === item.id 
                  ? 'bg-brand-500/10 text-white shadow-[0_0_20px_rgba(56,189,248,0.15)] border border-brand-500/20' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
            >
              <div className={`${currentView === item.id ? 'text-brand-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                {item.icon}
              </div>
              {item.label}
              {currentView === item.id && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-400 shadow-[0_0_5px_#38bdf8]" />
              )}
            </button>
          ))}
        </div>

        {/* Search & Profile Section (Bottom of Sidebar) */}
        <div className="mt-auto space-y-6">
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-brand-400">
                    <Icons.Search />
                </div>
                <input 
                    type="text" 
                    placeholder="Search Synapse..." 
                    className="w-full bg-dark-900/50 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-brand-500/50 focus:bg-dark-900 transition-all"
                />
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="relative">
                    <img 
                        src="https://picsum.photos/100/100?random=99" 
                        alt="User" 
                        className="w-10 h-10 rounded-full object-cover border border-white/10"
                    />
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-dark-900 rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">Alex Morgan</p>
                    <p className="text-xs text-slate-400 truncate">Pro Member</p>
                </div>
            </div>
        </div>
      </nav>

      {/* MOBILE HEADER - TOP (Logo only) */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-dark-950/90 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2" onClick={() => setView(ViewState.FEED)}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-white font-bold text-xl tracking-tight">Synapse</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 p-[1px]">
             <img 
                src="https://picsum.photos/100/100?random=99" 
                alt="User" 
                className="rounded-full h-full w-full object-cover border border-dark-950"
            />
        </div>
      </div>
      
      {/* MOBILE NAV - BOTTOM (Standard Tab Bar) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-dark-900/95 backdrop-blur-lg border-t border-white/10 pb-safe z-50">
        <div className="flex justify-around p-2">
             {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`flex flex-col items-center py-2 px-4 rounded-xl transition-all ${currentView === item.id ? 'text-brand-400 bg-white/5' : 'text-slate-500'}`}
                >
                  <div className="transform scale-90 mb-1">{item.icon}</div>
                  <span className="text-[10px] font-medium">{item.label}</span>
                </button>
              ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;