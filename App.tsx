import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProjectFeed from './components/ProjectFeed';
import TalentPool from './components/TalentPool';
import JobBoard from './components/JobBoard';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewState>(ViewState.FEED);

  const renderView = () => {
    switch (currentView) {
      case ViewState.FEED:
        return <ProjectFeed />;
      case ViewState.TALENT:
        return <TalentPool />;
      case ViewState.JOBS:
        return <JobBoard />;
      default:
        return <ProjectFeed />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100 font-sans selection:bg-brand-500/30">
      <Navbar currentView={currentView} setView={setView} />
      
      {/* 
         Main Layout Adjustment: 
         - md:mr-72 adds margin to the right to prevent content from hiding behind the sidebar 
         - pt-20 handles top spacing for Mobile Header
         - md:pt-10 resets top spacing for Desktop since sidebar is on the right
      */}
      <main className="pt-20 md:pt-10 md:mr-72 px-4 sm:px-6 lg:px-8 transition-all duration-300">
        {renderView()}
      </main>

      {/* Decorative background elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/10 rounded-full blur-[120px]" />
         <div className="absolute bottom-[-10%] right-[20%] w-[40%] h-[40%] bg-brand-900/10 rounded-full blur-[120px]" />
      </div>
    </div>
  );
};

export default App;