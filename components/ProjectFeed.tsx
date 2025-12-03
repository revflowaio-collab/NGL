import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { MOCK_PROJECTS, Icons } from '../constants';
import { generateCreativeIdea } from '../services/geminiService';

const ProjectFeed: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
    const [idea, setIdea] = useState<{title: string, description: string} | null>(null);
    const [loadingIdea, setLoadingIdea] = useState(false);

    const handleGetIdea = async () => {
        setLoadingIdea(true);
        const newIdea = await generateCreativeIdea();
        setIdea(newIdea);
        setLoadingIdea(false);
    }

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-20">
      
      {/* Inspiration Header */}
      <div className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-500/20 rounded-2xl p-6 text-center backdrop-blur-sm">
        <h2 className="text-2xl font-bold text-white mb-2">Build the Future</h2>
        <p className="text-slate-400 mb-4">Discover what the world's top AI engineers are creating with Gemini, Veo, and more.</p>
        
        {!idea && !loadingIdea && (
            <button 
                onClick={handleGetIdea}
                className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2 rounded-full font-medium transition-all shadow-lg hover:shadow-brand-500/25 flex items-center gap-2 mx-auto"
            >
                <Icons.Sparkles />
                Generate Project Idea
            </button>
        )}
        
        {loadingIdea && <p className="text-brand-400 animate-pulse">Consulting the AI Muse...</p>}

        {idea && (
             <div className="mt-4 bg-black/30 p-4 rounded-xl text-left border border-white/10 animate-fade-in">
                <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-brand-300">{idea.title}</h3>
                    <button onClick={() => setIdea(null)} className="text-xs text-slate-500 hover:text-white">Close</button>
                </div>
                <p className="text-slate-300 text-sm mt-1">{idea.description}</p>
             </div>
        )}
      </div>

      {/* Feed Items */}
      <div className="space-y-6">
        {projects.map((project) => (
          <div key={project.id} className="bg-dark-900 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-colors shadow-2xl shadow-black/50">
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={project.author.avatar} alt={project.author.name} className="w-10 h-10 rounded-full border border-white/10" />
                <div>
                  <h3 className="text-white font-medium text-sm">{project.author.name}</h3>
                  <p className="text-slate-500 text-xs">{project.author.role}</p>
                </div>
              </div>
              <span className="text-slate-600 text-xs">{project.timestamp}</span>
            </div>

            {/* Media */}
            <div className="relative aspect-video bg-black group cursor-pointer">
              <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 to-transparent opacity-60 pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4">
                 <h4 className="text-xl font-bold text-white mb-1 drop-shadow-md">{project.title}</h4>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium px-2 py-1 rounded-md bg-white/5 text-brand-300 border border-white/5">
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-6 pt-4 border-t border-white/5 text-slate-400 text-sm">
                 <button className="flex items-center gap-2 hover:text-pink-500 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                    {project.likes}
                 </button>
                 <button className="flex items-center gap-2 hover:text-brand-400 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                    {project.comments}
                 </button>
                 <button className="ml-auto flex items-center gap-2 hover:text-white transition-colors">
                    Share
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectFeed;