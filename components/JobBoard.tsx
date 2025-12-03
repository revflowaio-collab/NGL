import React, { useState } from 'react';
import { MOCK_JOBS, Icons } from '../constants';
import { Job } from '../types';
import { generateJobDescription } from '../services/geminiService';

const JobBoard: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [isCreating, setIsCreating] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // New Job Form State
  const [newJob, setNewJob] = useState<Partial<Job>>({
      title: '',
      description: '',
      budget: '',
      skillsRequired: []
  });

  const handleSmartCreate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    const result = await generateJobDescription(prompt);
    if (result) {
        setNewJob(prev => ({ ...prev, ...result }));
    }
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const job: Job = {
          id: Date.now().toString(),
          title: newJob.title || 'Untitled Role',
          company: 'My Company (Demo)',
          type: 'Freelance',
          budget: newJob.budget || 'Negotiable',
          description: newJob.description || '',
          skillsRequired: newJob.skillsRequired || [],
          postedAt: 'Just now'
      };
      setJobs([job, ...jobs]);
      setIsCreating(false);
      setNewJob({});
      setPrompt('');
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      
      <div className="flex justify-between items-end mb-8">
        <div>
            <h2 className="text-3xl font-bold text-white mb-2">Open Opportunities</h2>
            <p className="text-slate-400">Find work or find builders.</p>
        </div>
        <button 
            onClick={() => setIsCreating(!isCreating)}
            className="bg-brand-600 hover:bg-brand-500 text-white px-5 py-2.5 rounded-lg font-semibold transition-all shadow-lg shadow-brand-500/20"
        >
            {isCreating ? 'Cancel' : 'Post a Job'}
        </button>
      </div>

      {/* AI Job Creator */}
      {isCreating && (
          <div className="bg-dark-800 border border-brand-500/30 rounded-2xl p-6 mb-8 animate-fade-in shadow-2xl">
             <div className="mb-6">
                <label className="block text-brand-300 text-sm font-semibold mb-2 flex items-center gap-2">
                    <Icons.Sparkles /> 
                    AI Assistant (Gemini)
                </label>
                <div className="flex gap-2">
                    <input 
                        type="text" 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., I need a Python expert to build a RAG chatbot for my law firm..."
                        className="flex-1 bg-dark-900 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:ring-1 focus:ring-brand-500 outline-none"
                    />
                    <button 
                        onClick={handleSmartCreate}
                        disabled={isGenerating || !prompt}
                        className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                    >
                        {isGenerating ? 'Thinking...' : 'Auto-Fill'}
                    </button>
                </div>
             </div>

             <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-slate-400 text-xs uppercase font-bold mb-1">Job Title</label>
                    <input 
                        type="text" 
                        required
                        value={newJob.title}
                        onChange={e => setNewJob({...newJob, title: e.target.value})}
                        className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-brand-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-slate-400 text-xs uppercase font-bold mb-1">Description</label>
                    <textarea 
                        required
                        rows={3}
                        value={newJob.description}
                        onChange={e => setNewJob({...newJob, description: e.target.value})}
                        className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-brand-500 outline-none"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-slate-400 text-xs uppercase font-bold mb-1">Budget</label>
                        <input 
                            type="text" 
                            value={newJob.budget}
                            onChange={e => setNewJob({...newJob, budget: e.target.value})}
                            className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-brand-500 outline-none"
                        />
                    </div>
                    <div>
                         <label className="block text-slate-400 text-xs uppercase font-bold mb-1">Skills (Comma sep)</label>
                         <input 
                             type="text"
                             value={newJob.skillsRequired?.join(', ')}
                             onChange={e => setNewJob({...newJob, skillsRequired: e.target.value.split(',').map(s => s.trim())})}
                             className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-brand-500 outline-none"
                         />
                    </div>
                </div>
                <button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-white py-3 rounded-lg font-bold mt-4">
                    Publish Listing
                </button>
             </form>
          </div>
      )}

      {/* List */}
      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job.id} className="bg-dark-900 border border-white/5 rounded-xl p-6 hover:bg-white/[0.02] transition-colors cursor-pointer group">
             <div className="flex justify-between items-start mb-2">
                <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-brand-400 transition-colors">{job.title}</h3>
                    <p className="text-slate-400 text-sm">{job.company} • <span className="text-slate-500">{job.postedAt}</span></p>
                </div>
                <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/20">
                    {job.budget}
                </span>
             </div>

             <p className="text-slate-300 text-sm mb-4">{job.description}</p>

             <div className="flex items-center justify-between mt-4">
                 <div className="flex gap-2">
                    {job.skillsRequired.map(skill => (
                        <span key={skill} className="px-2 py-0.5 bg-white/5 text-slate-400 text-xs rounded border border-white/5">
                            {skill}
                        </span>
                    ))}
                 </div>
                 <button className="text-brand-400 text-sm font-semibold hover:text-brand-300">
                    Apply Now &rarr;
                 </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobBoard;