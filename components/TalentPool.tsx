import React, { useState } from 'react';
import { MOCK_USERS, Icons } from '../constants';
import { analyzeProfileMatch } from '../services/geminiService';

const TalentPool: React.FC = () => {
  const [filter, setFilter] = useState('');
  const [matchResult, setMatchResult] = useState<{id: string, text: string} | null>(null);
  const [analyzing, setAnalyzing] = useState<string | null>(null);

  const filteredUsers = MOCK_USERS.filter(u => 
    u.name.toLowerCase().includes(filter.toLowerCase()) || 
    u.skills.some(s => s.toLowerCase().includes(filter.toLowerCase()))
  );

  const handleAnalyze = async (userId: string, user: typeof MOCK_USERS[0]) => {
      setAnalyzing(userId);
      // Simulating a user looking for a specific role
      const dummyJobContext = "We need a Senior AI Engineer capable of deploying LLMs to production with high concurrency.";
      const analysis = await analyzeProfileMatch(user, dummyJobContext);
      setMatchResult({ id: userId, text: analysis });
      setAnalyzing(null);
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">World-Class AI Talent</h2>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
            <Icons.Search />
          </div>
          <input
            type="text"
            placeholder="Search by skill (e.g., 'Gemini', 'Python') or name..."
            className="w-full bg-dark-900 border border-white/10 text-white rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredUsers.map((user) => (
          <div key={user.id} className="bg-dark-900 border border-white/5 rounded-2xl p-6 hover:border-brand-500/30 transition-all group relative overflow-hidden">
            {/* Background Gradient Effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-500/10 transition-colors" />

            <div className="flex items-start gap-4 mb-4 relative z-10">
              <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full border-2 border-white/10 object-cover" />
              <div>
                <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-white">{user.name}</h3>
                    {user.verified && <Icons.CheckBadge />}
                </div>
                <p className="text-brand-400 text-sm font-medium">{user.role}</p>
                <p className="text-slate-500 text-xs mt-1">{user.rate}</p>
              </div>
            </div>

            <p className="text-slate-300 text-sm mb-4 line-clamp-2">{user.bio}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {user.skills.slice(0, 4).map(skill => (
                <span key={skill} className="px-2 py-1 rounded bg-slate-800 text-slate-300 text-xs border border-white/5">
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex gap-3 mt-auto">
              <button className="flex-1 bg-white text-dark-950 py-2 rounded-lg font-semibold hover:bg-slate-200 transition-colors text-sm">
                Connect
              </button>
              <button 
                onClick={() => handleAnalyze(user.id, user)}
                disabled={analyzing === user.id}
                className="flex-1 bg-white/5 text-white py-2 rounded-lg font-medium hover:bg-white/10 transition-colors text-sm border border-white/10 flex justify-center items-center gap-2"
              >
                 {analyzing === user.id ? 'Analyzing...' : <><Icons.Sparkles /> AI Match</>}
              </button>
            </div>
            
            {matchResult?.id === user.id && (
                <div className="mt-4 p-3 bg-brand-900/30 border border-brand-500/30 rounded-lg animate-fade-in">
                    <p className="text-xs text-brand-200 font-mono">
                        <span className="font-bold">AI Analysis:</span> {matchResult.text}
                    </p>
                </div>
            )}
          </div>
        ))}
      </div>
      
      {filteredUsers.length === 0 && (
          <div className="text-center py-20 text-slate-500">
              <p>No engineers found matching that skill.</p>
          </div>
      )}
    </div>
  );
};

export default TalentPool;