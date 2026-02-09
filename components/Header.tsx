
import React from 'react';
import { Cpu, Languages, ArrowLeft, Trash2, Moon, Sun } from 'lucide-react';
import { AppTheme } from '../types';

interface HeaderProps {
  currentLanguageLabel?: string;
  outputLanguageLabel?: string;
  onBack?: () => void;
  onClearChat?: () => void;
  showBack?: boolean;
  showClear?: boolean;
  theme: AppTheme;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  currentLanguageLabel, 
  outputLanguageLabel,
  onBack,
  onClearChat,
  showBack = false,
  showClear = false,
  theme,
  onToggleTheme
}) => {
  return (
    <header className={`flex items-center justify-between p-6 border-b backdrop-blur-md sticky top-0 z-50 transition-colors ${
      theme === 'dark' ? 'border-white/10 bg-black/20 text-white' : 'border-black/10 bg-white/50 text-slate-900'
    }`}>
      <div className="flex items-center gap-4">
        {showBack && onBack && (
          <button 
            onClick={onBack}
            className={`p-2 rounded-full transition-colors ${
              theme === 'dark' ? 'hover:bg-white/5 text-white/60 hover:text-white' : 'hover:bg-black/5 text-slate-500 hover:text-slate-900'
            }`}
          >
            <ArrowLeft size={20} />
          </button>
        )}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/20 rounded-lg">
            <Languages className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tighter">
              LINGO<span className="text-cyan-400">LIVE</span>
            </h1>
            <p className={`text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 ${
              theme === 'dark' ? 'text-white/40' : 'text-slate-400'
            }`}>
              <Cpu size={10} /> Powered by Chakri Labs
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-6">
        {currentLanguageLabel && outputLanguageLabel && (
          <div className={`hidden lg:flex items-center gap-4 text-xs font-medium uppercase tracking-widest ${
            theme === 'dark' ? 'text-white/60' : 'text-slate-600'
          }`}>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span> {currentLanguageLabel}
            </span>
            <span className="text-white/20">⟷</span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span> {outputLanguageLabel}
            </span>
          </div>
        )}

        <button
          onClick={onToggleTheme}
          title="Toggle Theme"
          className={`p-2 rounded-full transition-all ${
            theme === 'dark' ? 'hover:bg-white/10 text-white/50 hover:text-cyan-400' : 'hover:bg-black/5 text-slate-400 hover:text-cyan-600'
          }`}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {showClear && onClearChat && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onClearChat();
            }}
            title="Clear Chat Logs"
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 group border ${
              theme === 'dark' 
                ? 'border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500 hover:text-white border-red-500/40' 
                : 'border-red-200 bg-red-50 text-red-600 hover:bg-red-500 hover:text-white'
            }`}
          >
            <Trash2 size={16} className="group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-wider hidden sm:inline">Clear Logs</span>
          </button>
        )}
      </div>
    </header>
  );
};
