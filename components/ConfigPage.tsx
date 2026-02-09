
import React from 'react';
import { ArrowLeft, ArrowRightLeft, Globe, User, Settings, Sun, Moon, BookOpen, Repeat, Zap } from 'lucide-react';
import { SUPPORTED_LANGUAGES, VoiceOption, AppTheme, AppMode } from '../types';

interface ConfigPageProps {
  inputLangId: string;
  outputLangId: string;
  onInputLangChange: (id: string) => void;
  onOutputLangChange: (id: string) => void;
  onBack: () => void;
  onProceed: () => void;
  voice: VoiceOption;
  onVoiceChange: (voice: VoiceOption) => void;
  theme: AppTheme;
  onThemeChange: (theme: AppTheme) => void;
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
}

export const ConfigPage: React.FC<ConfigPageProps> = ({
  inputLangId,
  outputLangId,
  onInputLangChange,
  onOutputLangChange,
  onBack,
  onProceed,
  voice,
  onVoiceChange,
  theme,
  onThemeChange,
  mode,
  onModeChange
}) => {
  const isDark = theme === 'dark';

  const renderSelector = (title: string, selectedId: string, onChange: (id: string) => void) => (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-2 px-2">
        <Globe size={14} className="text-cyan-400" />
        <h3 className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-white/40' : 'text-slate-500'}`}>{title}</h3>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {SUPPORTED_LANGUAGES.map((lang) => (
          <button
            key={lang.id}
            onClick={() => onChange(lang.id)}
            className={`p-4 rounded-2xl border transition-all duration-300 text-left relative overflow-hidden group ${
              selectedId === lang.id
                ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.1)]'
                : isDark 
                  ? 'bg-white/5 border-white/10 text-white/40 hover:border-white/30 hover:bg-white/[0.07]'
                  : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div className="text-sm font-bold truncate relative z-10">{lang.label}</div>
            <div className="text-[10px] opacity-60 font-normal truncate relative z-10">{lang.native}</div>
            {selectedId === lang.id && (
              <div className="absolute top-0 right-0 p-1">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col p-6 max-w-5xl mx-auto w-full animate-in slide-in-from-right duration-500 overflow-y-auto custom-scrollbar pb-32">
      <div className="mb-8 flex items-center justify-between">
        <button onClick={onBack} className={`flex items-center gap-2 transition-colors ${isDark ? 'text-white/40 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}>
          <ArrowLeft size={20} />
          <span className="text-xs uppercase font-bold tracking-widest">Back</span>
        </button>
        <h2 className={`text-lg font-black tracking-tight uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>Neural Configuration</h2>
      </div>

      <div className="flex-1 space-y-12 py-4">
        {/* Mode Selection */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Zap size={14} className="text-cyan-400" />
            <h3 className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-white/40' : 'text-slate-500'}`}>Select Engine Mode</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => onModeChange('INTERPRETER')}
              className={`p-6 rounded-3xl border transition-all flex flex-col gap-3 group relative overflow-hidden ${
                mode === 'INTERPRETER'
                  ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.1)]'
                  : isDark ? 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Repeat size={24} className={mode === 'INTERPRETER' ? 'text-cyan-400' : 'text-white/20'} />
                <div className="text-left">
                  <div className="text-lg font-black uppercase tracking-tight">Interpreter</div>
                  <div className="text-[10px] opacity-60 font-bold tracking-widest">Translation Engine</div>
                </div>
              </div>
              <p className="text-xs text-left opacity-40 leading-relaxed">Seamless real-time voice translation between two parties. Optimal for international dialogue.</p>
            </button>

            <button
              onClick={() => onModeChange('TUTOR')}
              className={`p-6 rounded-3xl border transition-all flex flex-col gap-3 group relative overflow-hidden ${
                mode === 'TUTOR'
                  ? 'bg-purple-500/10 border-purple-400 text-purple-400 shadow-[0_0_30px_rgba(168,85,247,0.1)]'
                  : isDark ? 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <BookOpen size={24} className={mode === 'TUTOR' ? 'text-purple-400' : 'text-white/20'} />
                <div className="text-left">
                  <div className="text-lg font-black uppercase tracking-tight">AI Tutor</div>
                  <div className="text-[10px] opacity-60 font-bold tracking-widest">Learning Engine</div>
                </div>
              </div>
              <p className="text-xs text-left opacity-40 leading-relaxed">Interactive practice partner. Speak to learn, get corrections, and master fluency in real-time.</p>
            </button>
          </div>
        </div>

        {/* Languages */}
        <div className="space-y-10 border-t pt-10 border-white/5">
          {renderSelector(mode === 'TUTOR' ? "My Native Language" : "Source Language", inputLangId, onInputLangChange)}
          <div className="flex justify-center">
            <div className={`p-4 border rounded-full transition-all duration-500 ${isDark ? 'bg-white/5 border-white/10 text-cyan-400' : 'bg-white border-slate-200 text-cyan-600 shadow-sm'}`}>
              <ArrowRightLeft size={24} className={mode === 'TUTOR' ? 'text-purple-400' : 'text-cyan-400'} />
            </div>
          </div>
          {renderSelector(mode === 'TUTOR' ? "Learning Goal" : "Target Language", outputLangId, onOutputLangChange)}
        </div>

        {/* System Options */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 border-t pt-10 border-white/5`}>
          {/* Voice Selection */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-2">
              <User size={14} className="text-purple-400" />
              <h3 className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-white/40' : 'text-slate-500'}`}>Interpreter Voice</h3>
            </div>
            <div className="flex gap-3 bg-white/5 p-1 rounded-[20px] border border-white/5">
              {(['male', 'female'] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => onVoiceChange(v)}
                  className={`flex-1 p-4 rounded-[16px] transition-all flex items-center justify-center gap-2 font-black uppercase tracking-widest text-[10px] ${
                    voice === v 
                      ? 'bg-purple-500 text-white shadow-lg' 
                      : 'text-white/40 hover:text-white'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Theme Selection */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-2">
              <Settings size={14} className="text-cyan-400" />
              <h3 className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-white/40' : 'text-slate-500'}`}>Interface Theme</h3>
            </div>
            <div className="flex gap-3 bg-white/5 p-1 rounded-[20px] border border-white/5">
              {(['dark', 'light'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => onThemeChange(t)}
                  className={`flex-1 p-4 rounded-[16px] transition-all flex items-center justify-center gap-2 font-black uppercase tracking-widest text-[10px] ${
                    theme === t 
                      ? 'bg-cyan-500 text-black shadow-lg' 
                      : 'text-white/40 hover:text-white'
                  }`}
                >
                  {t === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={`mt-12 pt-6 border-t fixed bottom-0 left-0 right-0 z-10 p-6 ${isDark ? 'border-white/10 bg-[#0a0a0c]/90' : 'border-slate-200 bg-[#f8fafc]/90'} backdrop-blur-xl`}>
        <div className="max-w-5xl mx-auto">
          <button
            onClick={onProceed}
            disabled={inputLangId === outputLangId}
            className={`w-full py-6 rounded-[24px] font-black uppercase tracking-[0.3em] shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-20 disabled:grayscale disabled:cursor-not-allowed ${
              mode === 'INTERPRETER' ? 'bg-cyan-500 text-black shadow-cyan-500/20' : 'bg-purple-500 text-white shadow-purple-500/20'
            }`}
          >
            {inputLangId === outputLangId 
              ? "Select Different Pair" 
              : mode === 'INTERPRETER' ? "Initialize Neural Bridge" : "Begin Learning Session"}
          </button>
        </div>
      </div>
    </div>
  );
};
