
import React from 'react';
import { SessionStatus } from '../types';

interface VisualizerOrbProps {
  status: SessionStatus;
  isAiSpeaking: boolean;
}

export const VisualizerOrb: React.FC<VisualizerOrbProps> = ({ status, isAiSpeaking }) => {
  const isActive = status === SessionStatus.ACTIVE;
  
  return (
    <div className="relative flex items-center justify-center py-20">
      {/* Outer Pulse Rings */}
      {isActive && (
        <>
          <div className="absolute w-64 h-64 rounded-full border border-cyan-500/20 animate-pulse-cyan"></div>
          <div className="absolute w-80 h-80 rounded-full border border-purple-500/10 animate-pulse-purple"></div>
        </>
      )}

      {/* Main Orb Container */}
      <div className={`relative w-48 h-48 rounded-full flex items-center justify-center transition-all duration-700 ${
        isActive 
          ? 'scale-110 shadow-[0_0_100px_rgba(34,211,238,0.2)]' 
          : 'scale-90 opacity-40 grayscale'
      }`}>
        {/* Core Glow */}
        <div className={`absolute inset-0 rounded-full blur-2xl transition-colors duration-1000 ${
          isAiSpeaking ? 'bg-purple-600/40' : isActive ? 'bg-cyan-600/30' : 'bg-white/10'
        }`}></div>

        {/* Central Visual Structure */}
        <div className={`w-32 h-32 rounded-full border-4 border-dashed animate-[spin_10s_linear_infinite] transition-colors ${
          isAiSpeaking ? 'border-purple-400/40' : 'border-cyan-400/40'
        }`}></div>
        
        <div className={`absolute w-24 h-24 rounded-full border-2 border-white/20 flex items-center justify-center transition-transform duration-300 ${
          isActive ? 'scale-100' : 'scale-50'
        }`}>
           <div className={`w-12 h-12 rounded-full transition-all duration-300 ${
             isAiSpeaking 
              ? 'bg-purple-500 shadow-[0_0_30px_#a855f7] scale-125' 
              : isActive 
                ? 'bg-cyan-400 shadow-[0_0_30px_#22d3ee]' 
                : 'bg-white/20'
           }`}></div>
        </div>

        {/* HUD Elements */}
        {isActive && (
          <div className="absolute inset-[-40px] border border-white/5 rounded-full flex items-center justify-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-cyan-400 w-1 h-3 rounded-full"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-purple-500 w-1 h-3 rounded-full"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 bg-cyan-400 w-3 h-1 rounded-full"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-purple-500 w-3 h-1 rounded-full"></div>
          </div>
        )}
      </div>

      {/* Status Label */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
        <span className={`text-[10px] mono tracking-widest font-bold uppercase ${
          isActive ? (isAiSpeaking ? 'text-purple-400' : 'text-cyan-400') : 'text-white/20'
        }`}>
          {status === SessionStatus.CONNECTING ? 'Connecting to Core...' :
           status === SessionStatus.ACTIVE ? (isAiSpeaking ? 'LingoLive Responding...' : 'System Listening...') :
           'System Offline'}
        </span>
      </div>
    </div>
  );
};
