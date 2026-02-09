
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { Header } from './components/Header';
import { HistoryLog } from './components/HistoryLog';
import { VisualizerOrb } from './components/VisualizerOrb';
import { Controls } from './components/Controls';
import { WelcomePage } from './components/WelcomePage';
import { ConfigPage } from './components/ConfigPage';
import { SessionStatus, Transcription, SUPPORTED_LANGUAGES, ViewState, AppTheme, VoiceOption, AppMode } from './types';
import { 
  decodeBase64, 
  encodeBase64, 
  floatTo16BitPCM, 
  decodeAudioData 
} from './utils/audioUtils';

const INPUT_SAMPLE_RATE = 16000;
const OUTPUT_SAMPLE_RATE = 24000;

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('WELCOME');
  const [status, setStatus] = useState<SessionStatus>(SessionStatus.IDLE);
  const [history, setHistory] = useState<Transcription[]>([]);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [theme, setTheme] = useState<AppTheme>('dark');
  const [voice, setVoice] = useState<VoiceOption>('male');
  const [mode, setMode] = useState<AppMode>('INTERPRETER');
  
  const [inputLangId, setInputLangId] = useState('English');
  const [outputLangId, setOutputLangId] = useState('Telugu');
  
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const audioSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  
  const sessionRef = useRef<any>(null);
  const currentInputTransRef = useRef<string>('');
  const currentOutputTransRef = useRef<string>('');

  const stopAllAudio = useCallback(() => {
    audioSourcesRef.current.forEach(source => {
      try { source.stop(); } catch(e) {}
    });
    audioSourcesRef.current.clear();
    nextStartTimeRef.current = 0;
    setIsAiSpeaking(false);
  }, []);

  const clearHistory = useCallback(() => {
    if (window.confirm("Purge all neural logs and clear current conversation history?")) {
      setHistory([]);
      currentInputTransRef.current = '';
      currentOutputTransRef.current = '';
      // Also clear any running transcription buffers
      if (status === SessionStatus.ACTIVE) {
        // We don't necessarily stop the session, just wipe the UI state
      }
    }
  }, [status]);

  const updateChatHistory = (sender: 'user' | 'ai', text: string) => {
    if (!text) return;
    setHistory(prev => {
      const last = prev[prev.length - 1];
      if (last && last.sender === sender && (Date.now() - last.timestamp.getTime() < 8000)) {
        const updated = [...prev];
        updated[updated.length - 1] = { ...last, text: text, timestamp: new Date() };
        return updated;
      }
      return [...prev, {
        id: crypto.randomUUID(),
        sender,
        text,
        timestamp: new Date()
      }];
    });
  };

  const handleToggleSession = async () => {
    if (status === SessionStatus.ACTIVE || status === SessionStatus.CONNECTING) {
      if (sessionRef.current) sessionRef.current.close();
      stopAllAudio();
      setStatus(SessionStatus.IDLE);
      return;
    }

    try {
      setStatus(SessionStatus.CONNECTING);
      
      inputAudioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: INPUT_SAMPLE_RATE });
      outputAudioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: OUTPUT_SAMPLE_RATE });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

      const inputLang = SUPPORTED_LANGUAGES.find(l => l.id === inputLangId) || SUPPORTED_LANGUAGES[0];
      const outputLang = SUPPORTED_LANGUAGES.find(l => l.id === outputLangId) || SUPPORTED_LANGUAGES[1];

      const voiceName = voice === 'male' ? 'Puck' : 'Kore';

      const systemInstruction = mode === 'INTERPRETER' 
        ? `You are LingoLive, an elite real-time bilingual interpreter created by Chakri Labs. 
          Your goal is to provide seamless voice-to-voice translation specifically between ${inputLang.label} and ${outputLang.label}.
          If user speaks ${inputLang.label}, translate to ${outputLang.label}. If user speaks ${outputLang.label}, translate to ${inputLang.label}.
          Maintain engineering jargon precision and speak naturally.`
        : `You are LingoLive AI Tutor, a patient and friendly language coach from Chakri Labs. 
          The user's native language is ${inputLang.label} and they want to learn ${outputLang.label}.
          Conduct a real-time conversation to help them practice. 
          Speak mostly in ${outputLang.label} but provide brief corrections or translations in ${inputLang.label} when they make a mistake or seem confused.
          Display your sentences clearly. Encourage them to speak more!`;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setStatus(SessionStatus.ACTIVE);
            const source = inputAudioCtxRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = inputAudioCtxRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBuffer = floatTo16BitPCM(inputData);
              const base64Data = encodeBase64(new Uint8Array(pcmBuffer));
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' } });
              });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputAudioCtxRef.current!.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.inputTranscription) {
              currentInputTransRef.current += message.serverContent.inputTranscription.text;
              updateChatHistory('user', currentInputTransRef.current);
            }
            if (message.serverContent?.outputTranscription) {
              currentOutputTransRef.current += message.serverContent.outputTranscription.text;
              updateChatHistory('ai', currentOutputTransRef.current);
            }
            if (message.serverContent?.turnComplete) {
              currentInputTransRef.current = '';
              currentOutputTransRef.current = '';
            }

            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outputAudioCtxRef.current) {
              setIsAiSpeaking(true);
              const ctx = outputAudioCtxRef.current;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const audioBuffer = await decodeAudioData(decodeBase64(base64Audio), ctx, OUTPUT_SAMPLE_RATE, 1);
              const source = ctx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(ctx.destination);
              source.onended = () => {
                audioSourcesRef.current.delete(source);
                if (audioSourcesRef.current.size === 0) setIsAiSpeaking(false);
              };
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              audioSourcesRef.current.add(source);
            }
            if (message.serverContent?.interrupted) {
              stopAllAudio();
              currentInputTransRef.current = '';
              currentOutputTransRef.current = '';
            }
          },
          onerror: (err) => { setStatus(SessionStatus.ERROR); },
          onclose: () => { setStatus(SessionStatus.IDLE); stopAllAudio(); }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
          systemInstruction
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (err) { setStatus(SessionStatus.ERROR); }
  };

  const handleBack = () => {
    if (status === SessionStatus.ACTIVE || status === SessionStatus.CONNECTING) handleToggleSession();
    if (view === 'LIVE') setView('CONFIG');
    else if (view === 'CONFIG') setView('WELCOME');
  };

  const themeClasses = theme === 'dark' 
    ? 'bg-[#0a0a0c] text-white selection:bg-cyan-500/30' 
    : 'bg-[#f8fafc] text-slate-900 selection:bg-cyan-500/10';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${themeClasses}`}>
      {view !== 'WELCOME' && (
        <Header 
          currentLanguageLabel={inputLangId} 
          outputLanguageLabel={outputLangId}
          showBack={true}
          showClear={view === 'LIVE' && history.length > 0}
          onBack={handleBack}
          onClearChat={clearHistory}
          theme={theme}
          onToggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
        />
      )}
      
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {view === 'WELCOME' && (
          <WelcomePage onNext={() => setView('CONFIG')} theme={theme} />
        )}

        {view === 'CONFIG' && (
          <ConfigPage 
            inputLangId={inputLangId}
            outputLangId={outputLangId}
            onInputLangChange={setInputLangId}
            onOutputLangChange={setOutputLangId}
            onBack={handleBack}
            onProceed={() => setView('LIVE')}
            voice={voice}
            onVoiceChange={setVoice}
            theme={theme}
            onThemeChange={setTheme}
            mode={mode}
            onModeChange={setMode}
          />
        )}

        {view === 'LIVE' && (
          <>
            <div className="flex-none pt-2">
              <VisualizerOrb status={status} isAiSpeaking={isAiSpeaking} />
            </div>
            <HistoryLog history={history} isAiSpeaking={isAiSpeaking} theme={theme} />
            <Controls status={status} onToggle={handleToggleSession} selectedLangId={outputLangId} onLangChange={() => {}} mode={mode} />
          </>
        )}
      </main>

      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] blur-[120px] rounded-full transition-colors ${theme === 'dark' ? 'bg-cyan-500/5' : 'bg-cyan-500/10'}`}></div>
        <div className={`absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] blur-[120px] rounded-full transition-colors ${theme === 'dark' ? 'bg-purple-500/5' : 'bg-purple-500/10'}`}></div>
        <div className={`absolute inset-0 opacity-[0.03] ${theme === 'dark' ? "bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" : "bg-[url('https://www.transparenttextures.com/patterns/white-diamond.png')]"}`}></div>
      </div>
    </div>
  );
};

export default App;
