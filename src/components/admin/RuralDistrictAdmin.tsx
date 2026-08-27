'use client';

import React, { useState } from 'react';
import { 
  Radio, 
  Volume2, 
  Send, 
  Users, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  MessageSquare, 
  Sparkles, 
  Play, 
  Pause,
  PhoneCall,
  UserPlus,
  Wifi,
  WifiOff,
  BatteryCharging
} from 'lucide-react';
import { useUserStore } from '@/store/user-store';

interface VoiceProblem {
  id: string;
  village: string;
  district: string;
  citizenName: string;
  audioDuration: string;
  transcriptTa: string;
  transcriptEn: string;
  category: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  status: 'PENDING' | 'DISPATCHED' | 'DNA_CREATED';
  assignedTeam?: string;
  time: string;
}

const DEMO_VOICE_INBOX: VoiceProblem[] = [
  {
    id: 'voice-1',
    village: 'Kanchipuram North Hamlet',
    district: 'Kanchipuram',
    citizenName: 'Murugan S. (Panchayat Valve Operator)',
    audioDuration: '0:18s',
    transcriptTa: 'வடக்கு தெரு போர்வெல் 2ல் நீர் வரத்து குறைந்துள்ளது. பம்ப் சூடாகி நிற்கிறது. உடனே மாணவர்கள் பார்க்க வேண்டும்.',
    transcriptEn: 'Borewell 2 near North Street has low flow. Pump is overheating. Student team needs to inspect.',
    category: 'Water Management',
    severity: 'HIGH',
    status: 'PENDING',
    time: '15 mins ago'
  },
  {
    id: 'voice-2',
    village: 'Thanjavur Delta Farm Cluster',
    district: 'Thanjavur',
    citizenName: 'Muthukumar (Delta FPO Farmer)',
    audioDuration: '0:24s',
    transcriptTa: 'நெல் பயிரில் இலைகள் பழுப்பு நிறமாக மாறுகிறது. குருத்து பூச்சி தாக்கியுள்ளது போல் தெரிகிறது. மருந்து தெளிக்க ஆலோசனை தேவை.',
    transcriptEn: 'Paddy leaves turning brown with suspected stem borer infestation. Need AI pest diagnosis.',
    category: 'Agriculture',
    severity: 'HIGH',
    status: 'PENDING',
    time: '1 hour ago'
  },
  {
    id: 'voice-3',
    village: 'Mailam Tribal Pocket',
    district: 'Villupuram',
    citizenName: 'Vasanthi (ASHA Health Worker)',
    audioDuration: '0:32s',
    transcriptTa: 'மலை கிராமத்தில் 4 குழந்தைகளுக்கு தடுப்பூசி போட வேண்டும். ஆம்புலன்ஸ் சாலை பனிப்பொழிவால் துண்டிக்கப்பட்டுள்ளது.',
    transcriptEn: '4 infants in hill pocket need immunization follow-up. Road disconnected due to monsoon rain.',
    category: 'Healthcare',
    severity: 'CRITICAL',
    status: 'DISPATCHED',
    assignedTeam: 'MedPulse PHC Kiosk Team',
    time: '3 hours ago'
  }
];

export function RuralDistrictAdmin() {
  const { addNotification } = useUserStore();
  const [voiceList, setVoiceList] = useState<VoiceProblem[]>(DEMO_VOICE_INBOX);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [broadcastMessage, setBroadcastMessage] = useState('காஞ்சிபுரம் வார்டு 1 மற்றும் 2 குடிநீர் விநியோகம் இன்று காலை 6:00 மணி முதல் 8:30 மணி வரை நடைபெறும். (Water schedule alert)');
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [broadcastSent, setBroadcastSent] = useState(false);

  const handlePlayAudio = (id: string, text: string) => {
    if (playingId === id) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setPlayingId(null);
      return;
    }

    setPlayingId(id);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.onend = () => setPlayingId(null);
      utterance.onerror = () => setPlayingId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setPlayingId(null), 3000);
    }
  };

  const handleDispatchTeam = (item: VoiceProblem) => {
    setVoiceList(voiceList.map(v => v.id === item.id ? { ...v, status: 'DISPATCHED', assignedTeam: 'REC HydroInnovators' } : v));
    addNotification({
      title: `Team Dispatched to ${item.village}`,
      message: `Assigned REC HydroInnovators to resolve audio complaint from ${item.citizenName}.`,
      type: 'SUCCESS',
      link: '/projects'
    });
  };

  const handleBroadcastSms = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBroadcasting(true);
    setTimeout(() => {
      setIsBroadcasting(false);
      setBroadcastSent(true);
      addNotification({
        title: 'Mass Village SMS Broadcast Dispatched',
        message: `Sent schedule alert to 520 rural households in Kanchipuram district via BSNL/Jio cellular gateway.`,
        type: 'SUCCESS',
        link: '/admin'
      });
      setTimeout(() => setBroadcastSent(false), 4000);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Rural Gateway Live Telemetry Monitor */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Radio className="w-4 h-4 text-emerald-400" />
              Rural Low-Bandwidth IoT Gateway & LoRaWAN Health
            </h3>
            <p className="text-xs text-slate-400">
              Monitoring offline-buffered edge sensor stations across remote village hamlets
            </p>
          </div>

          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
            3 of 3 District Hubs Online
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">Kanchipuram Hub</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <Wifi className="w-2.5 h-2.5" /> LoRa P2P Live
              </span>
            </div>
            <p className="text-[11px] text-slate-400">4 Hamlet Tank Probes • Solar MPPT Buffer</p>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/80">
              <span className="flex items-center gap-1 text-emerald-400"><BatteryCharging className="w-3 h-3" /> 94% Solar Batt</span>
              <span>Sync: 2 mins ago</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">Thanjavur Delta Hub</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <Wifi className="w-2.5 h-2.5" /> 2G Edge Synced
              </span>
            </div>
            <p className="text-[11px] text-slate-400">8 Pest Camera Traps • FPO Network</p>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/80">
              <span className="flex items-center gap-1 text-emerald-400"><BatteryCharging className="w-3 h-3" /> 88% Solar Batt</span>
              <span>Sync: 8 mins ago</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">Villupuram Hill Hub</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                <Wifi className="w-2.5 h-2.5" /> Offline Store & Forward
              </span>
            </div>
            <p className="text-[11px] text-slate-400">2 PHC Telemedicine Kiosks • ASHA Sync</p>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/80">
              <span className="flex items-center gap-1 text-amber-400"><BatteryCharging className="w-3 h-3" /> 72% Battery</span>
              <span>Sync: 24 mins ago</span>
            </div>
          </div>
        </div>
      </div>

      {/* Voice Problem Triage Queue */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-purple-400" />
              Rural Voice Problem Inbox & AI Translation Triage
            </h3>
            <p className="text-xs text-slate-400">
              Listen to citizen voice notes in Tamil/Hindi, view AI translated transcripts, and 1-click dispatch student teams
            </p>
          </div>

          <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
            {voiceList.filter(v => v.status === 'PENDING').length} Audio Notes Pending
          </span>
        </div>

        <div className="space-y-3">
          {voiceList.map((item) => {
            const isPlaying = playingId === item.id;

            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-200">{item.citizenName}</span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-rose-400" /> {item.village}
                    </span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {item.category}
                    </span>
                  </div>

                  <span className="text-[10px] text-slate-500 font-mono">{item.time}</span>
                </div>

                {/* Voice audio player button & transcript */}
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <button
                    onClick={() => handlePlayAudio(item.id, item.transcriptTa)}
                    className={`p-2.5 rounded-xl font-bold flex items-center gap-2 text-xs transition-colors shrink-0 ${
                      isPlaying 
                        ? 'bg-rose-600 text-white animate-pulse' 
                        : 'bg-purple-600 hover:bg-purple-500 text-white shadow-md'
                    }`}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlaying ? 'Playing...' : `Play Audio (${item.audioDuration})`}</span>
                  </button>

                  <div className="flex-1 space-y-1 text-xs">
                    <p className="text-purple-300 font-medium leading-relaxed">
                      &quot;{item.transcriptTa}&quot;
                    </p>
                    <p className="text-slate-400 text-[11px]">
                      <b className="text-slate-300">English AI Transcript: </b>
                      {item.transcriptEn}
                    </p>
                  </div>
                </div>

                {/* Triage Actions */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-800/80 text-xs">
                  <div>
                    {item.status === 'DISPATCHED' ? (
                      <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Dispatched to {item.assignedTeam}
                      </span>
                    ) : (
                      <span className="text-[11px] text-amber-400 font-mono">
                        ⏳ Awaiting Student Team Assignment
                      </span>
                    )}
                  </div>

                  {item.status === 'PENDING' && (
                    <button
                      onClick={() => handleDispatchTeam(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02]"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Dispatch REC Hydro Team</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mass Village SMS / Voice Broadcast Engine */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Send className="w-4 h-4 text-blue-400" />
              Mass Village SMS / Voice Schedule Broadcaster
            </h3>
            <p className="text-xs text-slate-400">
              Dispatches water release schedules and emergency warnings to 520 rural phone numbers in vernacular Tamil
            </p>
          </div>
          <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            520 Verified Phone Numbers
          </span>
        </div>

        <form onSubmit={handleBroadcastSms} className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Broadcast Message in Tamil / English:
            </label>
            <textarea
              rows={2}
              value={broadcastMessage}
              onChange={(e) => setBroadcastMessage(e.target.value)}
              className="w-full p-3 text-xs rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 text-slate-200 outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] text-slate-500">
              Channels: GSM SMS • IVR Voice Call • Panchayat Loudspeaker Box
            </span>

            <button
              type="submit"
              disabled={isBroadcasting}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white text-xs font-bold shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isBroadcasting ? 'Transmitting to 520 Mobile Phones...' : broadcastSent ? '✓ Broadcast Delivered!' : 'Broadcast to Village (520 Households)'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
