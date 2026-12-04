import { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';

interface VoicePlayerProps {
  title: string;
  english: string;
  hinglish: string;
}

export function VoicePlayer({ title, english, hinglish }: VoicePlayerProps) {
  const [lang, setLang] = useState<'english' | 'hinglish'>('english');
  const [rate, setRate] = useState<number>(1.0);
  const [speaking, setSpeaking] = useState(false);

  const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const activeScript = lang === 'english' ? english : hinglish;

  useEffect(() => {
    return () => {
      if (hasSpeech) {
        window.speechSynthesis.cancel();
      }
    };
  }, [hasSpeech, title]);

  const handlePlay = () => {
    if (!hasSpeech) {
      setSpeaking((s) => !s);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(activeScript);
    utterance.lang = lang === 'english' ? 'en-US' : 'en-IN';
    utterance.rate = rate;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    if (hasSpeech) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Voice Explanation</h3>
          <p className="text-xs text-slate-500">
            Listen to quick exam audio summary in English or Hinglish
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                handleStop();
                setLang('english');
              }}
              className={`min-h-[32px] px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                lang === 'english' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => {
                handleStop();
                setLang('hinglish');
              }}
              className={`min-h-[32px] px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                lang === 'hinglish' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hinglish
            </button>
          </div>

          <select
            aria-label="Speech speed"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="min-h-[38px] rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700"
          >
            <option value={0.85}>0.85x</option>
            <option value={1.0}>1.0x</option>
            <option value={1.15}>1.15x</option>
          </select>

          {speaking ? (
            <button
              type="button"
              onClick={handleStop}
              className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5" />
              <span>Stop</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePlay}
              className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Listen</span>
            </button>
          )}
        </div>
      </div>

      <p className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-sm text-slate-700 leading-relaxed">
        {activeScript}
      </p>
    </div>
  );
}
