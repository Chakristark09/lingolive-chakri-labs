
import React from 'react';
import { Mic, Square, Loader2 } from 'lucide-react';
import { SessionStatus, AppMode } from '../types';

interface ControlsProps {
  status: SessionStatus;
  onToggle: () => void;
  selectedLangId: string;
  onLangChange: (id: string) => void;
  mode: AppMode;
}

export const Controls: React.FC<ControlsProps> = ({ status, onToggle, selectedLangId, mode }) => {
  const isConnecting = status === SessionStatus.CONNECTING;
  const isActive = status === SessionStatus.ACTIVE;

  return (
    <div className="p-6 border-t border-white/10 bg-black/40 backdrop-blur-xl flex flex-col items-center gap-4">
      <div className="flex flex-col items-center gap-3">
        <button
          onClick={onToggle}
          disabled={isConnecting}
          className={`relative group flex items-center justify-center gap-3 px-10 py-5 rounded-full font-extrabold uppercase tracking-[0.2em] transition-all duration-300 overflow-hidden ${
            isActive 
              ? 'bg-red-500/10 text-red-400 border border-red-500/40 hover:bg-red-500 hover:text-white' 
              : mode === 'INTERPRETER'
                ? 'bg-cyan-500 text-black shadow-[0_0_40px_rgba(34,211,238,0.3)] hover:scale-105 active:scale-95'
                : 'bg-purple-500 text-white shadow-[0_0_40px_rgba(168,85,247,0.3)] hover:scale-105 active:scale-95'
          } disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed`}
        >
          <div className="relative z-10 flex items-center gap-3">
            {isConnecting ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : isActive ? (
              <Square className="w-6 h-6" fill="currentColor" />
            ) : (
              <Mic className="w-6 h-6" />
            )}
            <span>
              {isConnecting ? 'Connecting...' : isActive ? 'Stop Session' : mode === 'INTERPRETER' ? 'Start Translation' : 'Start Learning'}
            </span>
          </div>
          {!isActive && !isConnecting && (
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
          )}
        </button>

        <p className="text-[10px] font-medium text-white/30 uppercase tracking-widest text-center max-w-xs">
          {isActive 
            ? mode === 'INTERPRETER' 
              ? `Neural Bridge Active: Translating with ${selectedLangId}.` 
              : `AI Tutor Active: Practicing ${selectedLangId}.`
            : mode === 'INTERPRETER'
              ? "Press the button above to activate the real-time interpreter."
              : "Press the button above to start your language learning session."}
        </p>
      </div>
    </div>
  );
};
