'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useProblemStore } from '@/store/problem-store';
import { 
  Send, 
  Sparkles, 
  Mic, 
  RotateCcw, 
  Bot, 
  User, 
  MessageSquare,
  HelpCircle,
  CheckCircle2
} from 'lucide-react';

export function InterviewChat() {
  const { 
    interviewMessages, 
    sendInterviewMessage, 
    isAiThinking, 
    resetInterview 
  } = useProblemStore();

  const [inputVal, setInputVal] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [interviewMessages, isAiThinking]);

  const handleSend = (textToSend?: string, fieldTarget?: string) => {
    const message = textToSend || inputVal.trim();
    if (!message || isAiThinking) return;

    sendInterviewMessage(message, fieldTarget);
    if (!textToSend) setInputVal('');
  };

  const handleVoiceSimulate = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setInputVal("We have about 2,400 villagers across 4 hamlets. The borewells dry up completely in May and June.");
    }, 1500);
  };

  return (
    <div className="rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-800 flex flex-col h-full shadow-xl overflow-hidden">
      {/* Chat header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-950/40">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
              AI Adaptive Interview Agent
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono">
                Active
              </span>
            </h3>
            <p className="text-[10px] text-slate-400">Step-by-step societal problem unpacking</p>
          </div>
        </div>

        <button
          onClick={resetInterview}
          className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 px-2.5 py-1 rounded-lg hover:bg-slate-800 transition-colors"
          title="Reset conversation"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Messages scroll area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
        {interviewMessages.map((msg) => {
          const isAi = msg.sender === 'ai';

          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isAi ? 'items-start' : 'items-start flex-row-reverse'}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                isAi 
                  ? 'bg-blue-600/20 border border-blue-500/30 text-blue-400' 
                  : 'bg-emerald-600/20 border border-emerald-500/30 text-emerald-400'
              }`}>
                {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              {/* Message bubble */}
              <div className={`max-w-[85%] sm:max-w-[80%] space-y-2 ${
                isAi ? 'text-left' : 'text-right'
              }`}>
                <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                  isAi
                    ? 'bg-slate-950/80 text-slate-200 border border-slate-800 rounded-tl-sm'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-sm shadow-md'
                }`}>
                  <p className="whitespace-pre-line">{msg.content}</p>
                </div>

                {/* Suggested Chips for quick answering */}
                {isAi && msg.suggestedChips && msg.suggestedChips.length > 0 && (
                  <div className="pt-1 flex flex-wrap gap-1.5">
                    {msg.suggestedChips.map((chip, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(chip, msg.fieldTarget)}
                        className="text-[11px] px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-blue-600/20 text-slate-300 hover:text-blue-300 border border-slate-700 hover:border-blue-500/40 text-left transition-all"
                      >
                        ⚡ {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* AI thinking state */}
        {isAiThinking && (
          <div className="flex gap-3 items-start">
            <div className="w-8 h-8 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 rounded-tl-sm flex items-center gap-1.5 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce [animation-delay:0.4s]" />
              <span className="ml-2 font-mono text-[11px]">Analyzing root causes & telemetry constraints...</span>
            </div>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Input container */}
      <div className="p-3.5 border-t border-slate-800 bg-slate-950/60">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={handleVoiceSimulate}
            className={`p-2.5 rounded-xl border transition-colors shrink-0 ${
              isRecording 
                ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 animate-pulse' 
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border-slate-800'
            }`}
            title="Simulate Voice Input (Tamil / English)"
          >
            <Mic className="w-4 h-4" />
          </button>

          <input
            type="text"
            placeholder={isRecording ? "Listening to citizen voice in Tamil/English..." : "Describe problem details, population, power reliability, previous attempts..."}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            disabled={isAiThinking}
            className="flex-1 h-10 px-3.5 text-xs rounded-xl bg-slate-900 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-200 placeholder-slate-500 outline-none transition-all disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={!inputVal.trim() || isAiThinking}
            className="h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:hover:bg-blue-600 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md shadow-blue-500/20"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
