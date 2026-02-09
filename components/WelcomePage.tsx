
import React from 'react';
import { ChevronRight, AudioWaveform, Zap, Globe, BookOpen } from 'lucide-react';
import { AppTheme } from '../types';

interface WelcomePageProps {
  onNext: () => void;
  theme: AppTheme;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({ onNext, theme }) => {
  const isDark = theme === 'dark';

  return (
    <div className={`flex-1 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-1000`}>
      <div className="mb-12 relative">
        <div className={`absolute inset-0 blur-[100px] rounded-full animate-pulse ${isDark ? 'bg-cyan-500/20' : 'bg-cyan-500/10'}`}></div>
        <div className={`relative p-10 border rounded-[3rem] backdrop-blur-2xl shadow-2xl flex flex-col items-center group transition-all duration-500 ${
          isDark ? 'bg-white/5 border-white/10 hover:border-cyan-500/30' : 'bg-white/80 border-slate-200 hover:border-cyan-400/50'
        }`}>
          <div className="relative mb-6 transform transition-transform group-hover:scale-110 duration-500">
            <Globe size={64} className={isDark ? 'text-white/10' : 'text-slate-200'} />
            <AudioWaveform size={40} className="text-cyan-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
          </div>
          <h1 className={`text-5xl font-black tracking-tighter mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            LINGO<span className="text-cyan-400">LIVE</span>
          </h1>
          <div className="flex items-center gap-2">
            <div className={`h-px w-4 ${isDark ? 'bg-cyan-500/50' : 'bg-cyan-400'}`}></div>
            <p className={`text-[10px] uppercase tracking-[0.4em] font-bold ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              By Chakri Labs
            </p>
            <div className={`h-px w-4 ${isDark ? 'bg-cyan-500/50' : 'bg-cyan-400'}`}></div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mb-16 relative">
        <div className="relative">
          <h2 className={`text-4xl md:text-5xl font-black leading-tight tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Bridging <span className="relative inline-block px-1">
              <span className="relative z-10 text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">voices</span>
              <span className={`absolute bottom-2 left-0 w-full h-4 -skew-x-12 z-0 opacity-20 ${isDark ? 'bg-cyan-500' : 'bg-cyan-400'}`}></span>
            </span>
          </h2>
          <h2 className={`text-4xl md:text-5xl font-black leading-tight tracking-tight mt-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            at the speed of <span className="relative inline-block italic font-light px-1">
              <span className="relative z-10 text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.3)]">thought.</span>
              <span className={`absolute bottom-2 left-0 w-full h-4 skew-x-12 z-0 opacity-20 ${isDark ? 'bg-purple-500' : 'bg-purple-400'}`}></span>
            </span>
          </h2>
        </div>
        
        <p className={`mt-6 text-sm font-medium tracking-wide max-w-lg mx-auto ${isDark ? 'text-white/40' : 'text-slate-500'}`}>
          The world's first AI-powered neural bridge for <span className="text-cyan-400">real-time translation</span> and <span className="text-purple-400">instant language learning</span>.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4 opacity-20">
          <div className={`h-px w-16 bg-gradient-to-r from-transparent ${isDark ? 'to-white' : 'to-black'}`}></div>
          <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-white' : 'bg-black'}`}></div>
          <div className={`h-px w-16 bg-gradient-to-l from-transparent ${isDark ? 'to-white' : 'to-black'}`}></div>
        </div>
      </div>

      <button
        onClick={onNext}
        className="group relative flex items-center gap-6 px-16 py-6 bg-cyan-500 rounded-full font-black uppercase tracking-[0.3em] text-black shadow-[0_20px_60px_-15px_rgba(34,211,238,0.5)] transition-all hover:scale-105 active:scale-95 hover:shadow-[0_25px_80px_-10px_rgba(34,211,238,0.7)]"
      >
        <span className="relative z-10">Access Interface</span>
        <ChevronRight className="relative z-10 transition-transform group-hover:translate-x-2" size={24} />
      </button>
      
      <div className={`mt-16 flex flex-wrap justify-center gap-12 text-[10px] uppercase font-bold tracking-[0.25em] ${isDark ? 'text-white/30' : 'text-slate-400'}`}>
        <div className="flex items-center gap-2 group transition-colors hover:text-cyan-400">
          <Zap size={14} className="text-cyan-500 animate-pulse" /> 
          <span>Neural Engine</span>
        </div>
        <div className="flex items-center gap-2 group transition-colors hover:text-purple-400">
          <BookOpen size={14} className="text-purple-500" /> 
          <span>Language Mastery</span>
        </div>
        <div className="flex items-center gap-2 group transition-colors hover:text-cyan-400">
          <Zap size={14} className="text-cyan-500 animate-pulse" /> 
          <span>Global Bridge</span>
        </div>
      </div>
    </div>
  );
};
