'use client';

import React, { useState } from 'react';
import { useUserStore } from '@/store/user-store';
import { 
  MessageSquare, 
  Send, 
  Mic, 
  UploadCloud, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Sparkles, 
  User, 
  Droplets,
  Plus,
  ShieldCheck
} from 'lucide-react';
import { CitizenQuery } from '@/types';

export function RaiseQueryDesk() {
  const { citizenQueries, currentUser, raiseCitizenQuery, replyToCitizenQuery } = useUserStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'WATER_PRESSURE' | 'SENSOR_MAINTENANCE' | 'SCHEDULE_DELAY' | 'AGRICULTURE_PEST' | 'HEALTH_URGENT' | 'GENERAL'>('WATER_PRESSURE');
  const [queryText, setQueryText] = useState('');
  const [citizenPhone, setCitizenPhone] = useState('+91 98412 87654');
  const [village, setVillage] = useState('Kanchipuram North Hamlet (Ward 4)');
  const [isRecording, setIsRecording] = useState(false);
  const [voiceRecorded, setVoiceRecorded] = useState(false);
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});

  const handleVoiceRecord = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setVoiceRecorded(true);
      setQueryText('Overhead tank valve 3 pressure is reading 1.2 bar which is lower than usual. Please check.');
    }, 1500);
  };

  const handleCreateQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryText) return;

    raiseCitizenQuery({
      problemId: 'prob-water-kanchipuram',
      problemTitle: 'Seasonal Drinking Water Scarcity & Unmonitored Supply (Kanchipuram)',
      citizenName: currentUser.name,
      citizenPhone,
      village,
      category: selectedCategory,
      queryText,
      audioDuration: voiceRecorded ? '0:15s' : undefined
    });

    setQueryText('');
    setVoiceRecorded(false);
    setIsModalOpen(false);
  };

  const handleSendReply = (queryId: string) => {
    const text = replyInputs[queryId];
    if (!text) return;

    replyToCitizenQuery(
      queryId,
      text,
      currentUser.name,
      currentUser.role === 'CITIZEN' ? 'Citizen / Panchayat Member' : 'Engineering Lead'
    );

    setReplyInputs({ ...replyInputs, [queryId]: '' });
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20 uppercase">
              Citizen Grievance & Query Desk
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Direct Line to Student Engineers & Mentors</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            Raise a Query or Village Grievance
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Ask technical questions, report pressure drops, or clarify water schedules directly with the REC student engineering team.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-purple-500/20 transition-all hover:scale-[1.02] shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Raise New Query</span>
        </button>
      </div>

      {/* Query Threads List */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Active Query Conversations ({citizenQueries.length})
        </h3>

        <div className="space-y-4">
          {citizenQueries.map((q) => (
            <div
              key={q.id}
              className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4"
            >
              {/* Query Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-200">{q.citizenName}</span>
                  <span className="text-[10px] text-slate-400">• {q.village}</span>
                  <span className="text-[9px] px-2 py-0.5 rounded font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20 font-bold">
                    {q.category.replace('_', ' ')}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                    q.status === 'RESOLVED' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}>
                    {q.status === 'RESOLVED' ? '✓ RESOLVED' : '⏳ UNDER REVIEW'}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{q.createdAt}</span>
                </div>
              </div>

              {/* Citizen Query Body */}
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                <p>&quot;{q.queryText}&quot;</p>
                {q.audioDuration && (
                  <span className="inline-flex items-center gap-1 mt-2 text-[10px] text-purple-400 font-mono">
                    🎙️ Voice note attached ({q.audioDuration})
                  </span>
                )}
              </div>

              {/* Threaded Answers from Students / Mentors */}
              <div className="space-y-2.5 pt-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Responses from Engineering Cell & Mentors ({q.responses.length})
                </span>

                {q.responses.map((resp) => (
                  <div
                    key={resp.id}
                    className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-500/20 space-y-1 ml-3 sm:ml-6"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-blue-300 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                        {resp.responderName} <span className="text-[10px] text-slate-400 font-normal">({resp.responderRole})</span>
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">{resp.createdAt}</span>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed pt-0.5">
                      {resp.message}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Reply Form */}
              <div className="pt-2 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Type a follow-up reply..."
                  value={replyInputs[q.id] || ''}
                  onChange={(e) => setReplyInputs({ ...replyInputs, [q.id]: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendReply(q.id);
                  }}
                  className="flex-1 h-9 px-3 text-xs rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 text-slate-200 placeholder-slate-500 outline-none"
                />
                <button
                  onClick={() => handleSendReply(q.id)}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Reply</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Query Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border-2 border-purple-500/40 p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-purple-500/20 text-purple-400">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Raise Query / Grievance</h3>
                  <p className="text-xs text-slate-400">Sent directly to REC Hydro student team lead and mentor.</p>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateQuery} className="space-y-4">
              {/* Category */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Select Query Category:
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as any)}
                  className="w-full h-10 px-3 text-xs rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 text-slate-200 outline-none"
                >
                  <option value="WATER_PRESSURE">💧 Water Pressure / Pipe Leak</option>
                  <option value="SENSOR_MAINTENANCE">📡 Sensor Maintenance / Loose Probe</option>
                  <option value="SCHEDULE_DELAY">⏰ Water Timing / Release Schedule</option>
                  <option value="AGRICULTURE_PEST">🌾 Crop Disease / Soil Testing</option>
                  <option value="HEALTH_URGENT">🏥 Medical / PHC Telemedicine Request</option>
                  <option value="GENERAL">❓ Other Panchayat Technical Query</option>
                </select>
              </div>

              {/* Voice or text input */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-300">
                    Describe your Query:
                  </label>
                  <button
                    type="button"
                    onClick={handleVoiceRecord}
                    className={`text-xs px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-colors ${
                      isRecording 
                        ? 'bg-rose-600 text-white animate-pulse' 
                        : voiceRecorded 
                          ? 'bg-emerald-600 text-white' 
                          : 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>{isRecording ? 'Listening in Tamil...' : voiceRecorded ? '✓ Voice Recorded' : 'Record Voice'}</span>
                  </button>
                </div>

                <textarea
                  rows={3}
                  required
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  placeholder="Explain what is happening in the hamlet..."
                  className="w-full p-3 text-xs rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 text-slate-200 outline-none resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-purple-500/20 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Query</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
