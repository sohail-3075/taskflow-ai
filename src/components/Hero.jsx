import React from 'react';
import { ArrowRight, Play, Shield, Zap, Star } from 'lucide-react';

const Hero = () => {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-950">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/3 w-75 h-75 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs md:text-sm font-medium mb-6 animate-pulse">
            <Star size={14} className="fill-indigo-400" />
            <span>Introducing TaskFlow AI v1.0</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight md:leading-none">
            Let AI Manage Your Tasks <br />
            <span className="bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              While You Focus on Flow.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            TaskFlow AI automatically prioritizes your daily tasks, schedules meetings, and tracks progress so your team stays in perfect sync.
          </p>

          {/* Active Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={scrollToPricing}
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 group"
            >
              Start Free Trial
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => alert("Watch Demo Video coming soon!")}
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 px-8 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
            >
              <Play size={18} className="fill-slate-200" />
              Watch Demo
            </button>
          </div>

          <div className="mt-12 pt-12 border-t border-slate-900 grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto text-slate-500 text-sm">
            <div className="flex items-center justify-center gap-2">
              <Shield size={18} className="text-indigo-500" />
              <span>Enterprise Grade Security</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Zap size={18} className="text-indigo-500" />
              <span>No Credit Card Required</span>
            </div>
            <div className="flex items-center justify-center gap-2 col-span-2 md:col-span-1">
              <div className="flex -space-x-1">
                <span className="w-6 h-6 rounded-full bg-slate-800 border border-slate-950 flex items-center justify-center text-[10px] text-white">A</span>
                <span className="w-6 h-6 rounded-full bg-slate-700 border border-slate-950 flex items-center justify-center text-[10px] text-white">B</span>
                <span className="w-6 h-6 rounded-full bg-indigo-600 border border-slate-950 flex items-center justify-center text-[10px] text-white">+5k</span>
              </div>
              <span className="text-slate-400">Trusted by 5,000+ Teams</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;