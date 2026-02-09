
export interface Transcription {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export enum SessionStatus {
  IDLE = 'IDLE',
  CONNECTING = 'CONNECTING',
  ACTIVE = 'ACTIVE',
  ERROR = 'ERROR'
}

export type ViewState = 'WELCOME' | 'CONFIG' | 'LIVE';
export type AppTheme = 'dark' | 'light';
export type VoiceOption = 'male' | 'female';
export type AppMode = 'INTERPRETER' | 'TUTOR';

export type SupportedLanguage = {
  id: string;
  label: string;
  native: string;
  color: string;
};

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = [
  { id: 'English', label: 'English', native: 'English', color: 'border-cyan-500 text-cyan-400' },
  { id: 'Telugu', label: 'Telugu', native: 'తెలుగు', color: 'border-purple-500 text-purple-400' },
  { id: 'Hindi', label: 'Hindi', native: 'हिन्दी', color: 'border-orange-500 text-orange-400' },
  { id: 'Kannada', label: 'Kannada', native: 'ಕನ್ನಡ', color: 'border-yellow-500 text-yellow-400' },
  { id: 'Tamil', label: 'Tamil', native: 'தமிழ்', color: 'border-green-500 text-green-400' },
  { id: 'Marathi', label: 'Marathi', native: 'मराठी', color: 'border-blue-500 text-blue-400' },
  { id: 'Malayalam', label: 'Malayalam', native: 'മലയാളം', color: 'border-red-500 text-red-400' },
  { id: 'Bengali', label: 'Bengali', native: 'বাংলা', color: 'border-pink-500 text-pink-400' },
  { id: 'Gujarati', label: 'Gujarati', native: 'ગુજરાતી', color: 'border-emerald-500 text-emerald-400' },
  { id: 'Urdu', label: 'Urdu', native: 'اردو', color: 'border-stone-500 text-stone-400' },
  { id: 'Odia', label: 'Odia', native: 'ଓଡ଼ିଆ', color: 'border-indigo-500 text-indigo-400' },
];
