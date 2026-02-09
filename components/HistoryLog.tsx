
import React, { useEffect, useRef } from 'react';
import { Transcription, AppTheme } from '../types';
import { Bot, Terminal } from 'lucide-react';

interface HistoryLogProps {
  history: Transcription[];
  isAiSpeaking: boolean;
  theme: AppTheme;
}

export const HistoryLog: React.FC<HistoryLogProps> = ({ history, isAiSpeaking, theme }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [history, isAiSpeaking]);

  const textColor = theme === 'dark' ? 'text-white' : 'text-slate-900';
  const subLabelColor = theme === 'dark' ? 'text-white/30' : 'text-slate-400';

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto overflow-hidden flex flex-col px-4 mb-4">
      <div className="flex items-center gap-3 mb-6 px-4">
        <Terminal size={14} className="text-cyan-400 opacity-50" />
        <h2 className={`text-[10px] font-black uppercase tracking-[0.4em] ${subLabelColor}`}>Neural Log Stream</h2>
        <div className={`h-[1px] flex-1 ${theme === 'dark' ? 'bg-gradient-to-r from-white/10 to-transparent' : 'bg-gradient-to-r from-black/10 to-transparent'}`}></div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-6 pr-4 custom-scrollbar"
        style={{ scrollbarWidth: 'thin' }}
      >
        {history.length === 0 ? (
          <div className={`h-full flex items-center justify-center opacity-10 flex-col gap-6 py-20 ${theme === 'dark' ? 'invert-0' : 'invert'}`}>
            <div className="w-20 h-20 rounded-3xl border border-white flex items-center justify-center animate-pulse">
              <Bot size={32} />
            </div>
            <p className="text-xs uppercase tracking-[0.5em] font-bold">Waiting for Signal...</p>
          </div>
        ) : (
          history.map((item, idx) => (
            <div 
              key={item.id || idx}
              className={`flex w-full animate-in fade-in slide-in-from-bottom-4 duration-500 ${
                item.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div className={`flex flex-col max-w-[85%] sm:max-w-[70%] ${item.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center gap-3 mb-2 px-2">
                   {item.sender === 'ai' && <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span>}
                   <span className={`text-[9px] font-black uppercase tracking-widest ${
                     item.sender === 'user' ? 'text-cyan-500' : 'text-purple-500'
                   }`}>
                    {item.sender === 'user' ? 'Transmission Source' : 'Neural Translation'}
                  </span>
                  <span className={`text-[8px] font-mono ${theme === 'dark' ? 'opacity-20' : 'opacity-40'}`}>
                    {item.timestamp.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                  {item.sender === 'user' && <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>}
                </div>

                <div className={`relative p-5 rounded-2xl text-sm leading-relaxed border backdrop-blur-md shadow-lg ${
                  item.sender === 'user' 
                    ? theme === 'dark' 
                      ? 'bg-cyan-500/[0.03] border-cyan-500/30 text-cyan-50 rounded-tr-none' 
                      : 'bg-cyan-50 border-cyan-200 text-cyan-900 rounded-tr-none shadow-cyan-100'
                    : theme === 'dark'
                      ? 'bg-purple-500/[0.03] border-purple-500/30 text-purple-50 rounded-tl-none'
                      : 'bg-purple-50 border-purple-200 text-purple-900 rounded-tl-none shadow-purple-100'
                }`}>
                  <div className={`absolute top-0 ${item.sender === 'user' ? 'right-0' : 'left-0'} w-2 h-2 border-t border-r ${
                    item.sender === 'user' ? 'border-cyan-400' : 'border-purple-400'
                  } opacity-40`}></div>
                  
                  <p className="relative z-10 font-medium">{item.text}</p>
                  
                  <div className={`mt-3 pt-2 border-t flex items-center gap-2 opacity-30 text-[8px] font-bold uppercase tracking-widest ${
                    theme === 'dark' ? 'border-white/5' : 'border-black/5'
                  }`}>
                    {item.sender === 'user' ? 'Verified Input' : 'Core Result'}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
        
        {isAiSpeaking && (
           <div className="flex justify-start animate-in fade-in slide-in-from-left-4 duration-300">
             <div className={`p-4 rounded-2xl rounded-tl-none flex gap-1 ${theme === 'dark' ? 'bg-purple-500/10 border border-purple-500/20' : 'bg-purple-50 border border-purple-200'}`}>
               <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:-0.3s]"></div>
               <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:-0.15s]"></div>
               <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce"></div>
             </div>
           </div>
        )}
      </div>
    </div>
  );
};
