'use client';

import React, { useState } from 'react';
import { useUserStore } from '@/store/user-store';
import { useProblemStore } from '@/store/problem-store';
import { 
  Volume2, 
  VolumeX, 
  Mic, 
  Sparkles, 
  Droplets, 
  Sprout, 
  HeartPulse, 
  Zap, 
  CheckCircle2, 
  Clock, 
  PhoneCall, 
  MessageSquare, 
  MapPin, 
  AlertTriangle, 
  ChevronRight, 
  ArrowRight,
  Send,
  X,
  UploadCloud,
  FileCheck
} from 'lucide-react';
import Link from 'next/link';

type Language = 'ta' | 'en' | 'hi';

const TRANSLATIONS = {
  en: {
    welcome: 'Vanakkam, Priya Raman!',
    roleTitle: 'Kanchipuram Panchayat • Ward 4 Water Council',
    speechText: 'Village water update: Overhead Tank 1 is 82% full. Water will be released today between 6:00 AM and 8:30 AM for Hamlets 1 and 2. Student team REC Hydro is testing new solar sensors.',
    audioListen: 'Listen in English',
    quickReport: 'Quick 1-Tap Village Help & Report',
    quickReportDesc: 'Report broken pipes, dry borewells, or crop disease in 1 tap with voice recording.',
    waterIssue: 'Water Outage / Leak',
    cropIssue: 'Crop Disease / Pest',
    healthIssue: 'Medical / PHC Help',
    powerIssue: 'Power Cut / Solenoid',
    liveVillageStatus: 'My Village Live Infrastructure Telemetry',
    tankLevel: 'Overhead Tank 1 Level',
    waterSchedule: 'Next Water Supply Schedule',
    activeTeam: 'Assigned Student Engineering Team',
    callTeam: 'Call Lead',
    messageTeam: 'Message',
    problemStatus: 'Village Problem Status',
    problemStatusDesc: 'Seasonal Drinking Water Scarcity Challenge',
    step1: 'Reported',
    step2: 'AI DNA Generated',
    step3: 'Prototype Testing',
    step4: 'Pilot Live in Ward',
    step5: 'Impact Verified',
    voiceReportTitle: 'Record Voice Problem in Tamil / English',
    voiceReportHint: 'Tap microphone and speak in your mother tongue. AI will convert to engineering requirements.',
    submitReport: 'Send to Panchayat & Student Cell',
    recordedVoice: 'Voice message recorded (0:14s): "Borewell 2 near North street is making noise and water pressure has dropped."',
    photoAttached: 'Photo attached: borewell_pipe_leak.jpg'
  },
  ta: {
    welcome: 'வணக்கம், பிரியா ராமன்!',
    roleTitle: 'காஞ்சிபுரம் பஞ்சாயத்து • வார்டு 4 குடிநீர் குழு',
    speechText: 'கிராம குடிநீர் தகவல்: மேல்நிலைத் தொட்டி 1ல் 82% தண்ணீர் உள்ளது. இன்று காலை 6:00 மணி முதல் 8:30 மணி வரை வார்டு 1 மற்றும் 2க்கு தண்ணீர் விநியோகம் செய்யப்படும். REC கல்லூரி மாணவர்கள் புதிய சென்சார்களை பொருத்துகின்றனர்.',
    audioListen: 'தமிழில் கேட்க (Audio)',
    quickReport: 'ஒரு தொடுதலில் கிராம புகார்கள் & உதவி',
    quickReportDesc: 'குடிநீர் பிரச்சனை, பயிர் நோய், மருத்துவ உதவி - குரல் பதிவில் உடனே தெரிவிக்கவும்.',
    waterIssue: 'குடிநீர் தட்டுப்பாடு / கசிவு',
    cropIssue: 'பயிர் பூச்சி நோய்',
    healthIssue: 'மருத்துவ உதவி (PHC)',
    powerIssue: 'மின் தடை / பம்ப் பிரச்சனை',
    liveVillageStatus: 'நமது கிராமத்தின் நேரடி குடிநீர் நிலை',
    tankLevel: 'மேல்நிலைத் தொட்டி நீர் மட்டம்',
    waterSchedule: 'அடுத்த குடிநீர் திறக்கும் நேரம்',
    activeTeam: 'பணியாற்றும் மாணவர் பொறியியல் குழு',
    callTeam: 'அழைக்கவும்',
    messageTeam: 'செய்தி',
    problemStatus: 'கிராம திட்டத்தின் முன்னேற்றம்',
    problemStatusDesc: 'காஞ்சிபுரம் குடிநீர் தட்டுப்பாடு தீர்வு திட்டம்',
    step1: 'பதிவு செய்யப்பட்டது',
    step2: 'AI பகுப்பாய்வு',
    step3: 'கருவி சோதனை',
    step4: 'கிராமத்தில் களப்பணி',
    step5: 'வெற்றிகரமான தீர்வு',
    voiceReportTitle: 'குரல் மூலம் புகார் தெரிவிக்கவும் (தமிழ்)',
    voiceReportHint: 'மைக் பட்டனை அழுத்தி தமிழில் பேசவும். AI உடனடியாக பொறியியல் விவரங்களாக மாற்றும்.',
    submitReport: 'பஞ்சாயத்து & மாணவர் குழுவிற்கு அனுப்பவும்',
    recordedVoice: 'குரல் பதிவு செய்யப்பட்டது (0:14 நொடி): "வடக்கு தெரு போர்வெல் 2ல் நீர் வரத்து குறைந்துள்ளது."',
    photoAttached: 'புகைப்படம் இணைக்கப்பட்டது: borewell_leak.jpg'
  },
  hi: {
    welcome: 'नमस्ते, प्रिया रमन!',
    roleTitle: 'कांचीपुरम पंचायत • वार्ड 4 जल परिषद',
    speechText: 'गाँव जल समाचार: ओवरहेड टैंक 1 में 82% पानी उपलब्ध है। आज सुबह 6:00 से 8:30 बजे तक पानी की आपूर्ति की जाएगी। छात्र इंजीनियरिंग टीम नए सेंसर का परीक्षण कर रही है।',
    audioListen: 'हिंदी में सुनें (Audio)',
    quickReport: '1-टैप ग्रामीण समस्या रिपोर्ट',
    quickReportDesc: 'पानी की कमी, फसल रोग या स्वास्थ्य समस्या सीधे आवाज़ में रिकॉर्ड करें।',
    waterIssue: 'पानी की समस्या / रिसाव',
    cropIssue: 'फसल कीट / रोग',
    healthIssue: 'प्राथमिक स्वास्थ्य सहायता',
    powerIssue: 'बिजली कटौती / पंप समस्या',
    liveVillageStatus: 'हमारे गाँव की जल स्थिति (लाइव)',
    tankLevel: 'ओवरहेड टैंक 1 स्तर',
    waterSchedule: 'पानी आपूर्ति का समय',
    activeTeam: 'सहायक छात्र इंजीनियरिंग टीम',
    callTeam: 'कॉल करें',
    messageTeam: 'संदेश',
    problemStatus: 'गाँव समस्या निवारण स्थिति',
    problemStatusDesc: 'कांचीपुरम पेयजल समाधान परियोजना',
    step1: 'दर्ज किया गया',
    step2: 'AI डीएनए तैयार',
    step3: 'प्रोटोटाइप परीक्षण',
    step4: 'गाँव में पायलट लाइव',
    step5: 'सफल सत्यापन',
    voiceReportTitle: 'आवाज़ में समस्या बताएं (हिंदी)',
    voiceReportHint: 'माइक दबाकर अपनी भाषा में बोलें। AI इसे इंजीनियरिंग टीम तक पहुंचाएगा।',
    submitReport: 'पंचायत व छात्र टीम को भेजें',
    recordedVoice: 'आवाज़ रिकॉर्ड हुई: "उत्तर गली बोरवेल 2 में पानी का दबाव कम हो गया है।"',
    photoAttached: 'फ़ोटो संलग्न: borewell_leak.jpg'
  }
};

export function RuralCitizenDashboard() {
  const { addNotification } = useUserStore();
  const [lang, setLang] = useState<Language>('ta'); // Default to Tamil for Kanchipuram context
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [selectedIssueCategory, setSelectedIssueCategory] = useState('WATER');
  const [isRecording, setIsRecording] = useState(false);
  const [voiceRecorded, setVoiceRecorded] = useState(false);

  const t = TRANSLATIONS[lang];

  // Speech synthesis simulator for accessibility
  const handleSpeak = () => {
    if (isSpeaking) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(t.speechText);
      utterance.rate = 0.9;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsSpeaking(false), 4000);
    }
  };

  const handleVoiceRecord = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setVoiceRecorded(true);
    }, 1500);
  };

  const handleSendReport = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification({
      title: lang === 'ta' ? 'குரல் புகார் பதிவு செய்யப்பட்டது' : 'Voice Report Submitted',
      message: lang === 'ta' 
        ? 'உங்கள் புகார் REC மாணவர் குழு மற்றும் காஞ்சிபுரம் பஞ்சாயத்திற்கு அனுப்பப்பட்டது.' 
        : 'Your audio complaint has been dispatched to the REC student engineering cell and Panchayat office.',
      type: 'SUCCESS',
      link: '/challenges'
    });
    setIsReportModalOpen(false);
    setVoiceRecorded(false);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Accessibility & Language Header */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-950/80 via-slate-900 to-indigo-950/80 border-2 border-blue-500/30 p-6 sm:p-8 shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                ✓ கிராம சேவை மையம் • Gram Citizen Portal
              </span>
              <span className="text-xs text-slate-400">Kanchipuram District</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {t.welcome}
            </h1>
            <p className="text-xs sm:text-sm text-blue-200 font-medium">
              {t.roleTitle}
            </p>
          </div>

          {/* Vernacular Language Selector */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-950/90 border border-slate-700 shrink-0">
            <button
              onClick={() => setLang('ta')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                lang === 'ta' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              தமிழ் (Tamil)
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                lang === 'en' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang('hi')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                lang === 'hi' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              हिंदी (Hindi)
            </button>
          </div>
        </div>

        {/* Big Audio Readout Button */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={handleSpeak}
              className={`p-3 rounded-2xl font-bold flex items-center gap-2 transition-all ${
                isSpeaking 
                  ? 'bg-rose-600 text-white animate-pulse' 
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
              }`}
              title="Listen to audio update"
            >
              {isSpeaking ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              <span className="text-xs">{isSpeaking ? 'பேசுவதை நிறுத்தவும் (Stop)' : t.audioListen}</span>
            </button>
            <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
              {t.speechText}
            </p>
          </div>
        </div>
      </div>

      {/* 4 Big Tactile 1-Tap Quick Action Buttons */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
            <Mic className="w-4 h-4 text-emerald-400" />
            {t.quickReport}
          </h2>
          <span className="text-xs text-slate-400">{t.quickReportDesc}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <button
            onClick={() => {
              setSelectedIssueCategory('WATER');
              setIsReportModalOpen(true);
            }}
            className="p-5 rounded-2xl bg-blue-950/40 hover:bg-blue-900/50 border-2 border-blue-500/30 hover:border-blue-400 transition-all text-left space-y-3 group shadow-xl hover:scale-[1.02]"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-600/30 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Droplets className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">{t.waterIssue}</h3>
              <p className="text-[10px] text-blue-300 mt-0.5">1-Tap Voice Report</p>
            </div>
          </button>

          <button
            onClick={() => {
              setSelectedIssueCategory('AGRICULTURE');
              setIsReportModalOpen(true);
            }}
            className="p-5 rounded-2xl bg-emerald-950/40 hover:bg-emerald-900/50 border-2 border-emerald-500/30 hover:border-emerald-400 transition-all text-left space-y-3 group shadow-xl hover:scale-[1.02]"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/30 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">{t.cropIssue}</h3>
              <p className="text-[10px] text-emerald-300 mt-0.5">Photo & Audio</p>
            </div>
          </button>

          <button
            onClick={() => {
              setSelectedIssueCategory('HEALTHCARE');
              setIsReportModalOpen(true);
            }}
            className="p-5 rounded-2xl bg-rose-950/40 hover:bg-rose-900/50 border-2 border-rose-500/30 hover:border-rose-400 transition-all text-left space-y-3 group shadow-xl hover:scale-[1.02]"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-600/30 text-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">{t.healthIssue}</h3>
              <p className="text-[10px] text-rose-300 mt-0.5">Urgent ASHA Link</p>
            </div>
          </button>

          <button
            onClick={() => {
              setSelectedIssueCategory('POWER');
              setIsReportModalOpen(true);
            }}
            className="p-5 rounded-2xl bg-amber-950/40 hover:bg-amber-900/50 border-2 border-amber-500/30 hover:border-amber-400 transition-all text-left space-y-3 group shadow-xl hover:scale-[1.02]"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-600/30 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">{t.powerIssue}</h3>
              <p className="text-[10px] text-amber-300 mt-0.5">Pump Trip Alert</p>
            </div>
          </button>
        </div>
      </div>

      {/* Live Village Infrastructure Telemetry */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-400" />
            {t.liveVillageStatus}
          </h3>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            🟢 Solar LoRa Node Live
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Tank Level */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 font-medium">{t.tankLevel}</span>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-emerald-400 font-mono">82%</span>
              <span className="text-xs text-slate-400 font-mono">41,000 / 50,000 Litres</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '82%' }} />
            </div>
            <p className="text-[10px] text-emerald-400 font-medium">✓ போதுமான நீர் இருப்பு உள்ளது (Normal)</p>
          </div>

          {/* Next Schedule */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 font-medium">{t.waterSchedule}</span>
            <p className="text-lg font-bold text-blue-300 font-mono">6:00 AM – 8:30 AM</p>
            <p className="text-xs text-slate-400">Ward 1 & 2 (North & East Streets)</p>
            <div className="pt-1 text-[10px] text-blue-400 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>SMS Alert sent to 520 households</span>
            </div>
          </div>

          {/* Assigned Student Team Card */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 font-medium">{t.activeTeam}</span>
            <p className="text-xs font-bold text-slate-200">REC HydroInnovators (Chennai)</p>
            <p className="text-[11px] text-slate-400">Lead: Arjun Kumar • Advisor: Dr. Suresh</p>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => alert('Dialing Arjun Kumar (REC Team Lead) at +91 98401 23456...')}
                className="flex-1 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center justify-center gap-1"
              >
                <PhoneCall className="w-3 h-3" />
                <span>{t.callTeam}</span>
              </button>
              <Link
                href="/problem-interview"
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium"
              >
                {t.messageTeam}
              </Link>
            </div>
          </div>
        </div>

        {/* 5-Step Village Solution Progress Bar */}
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300">{t.problemStatus}</span>
            <span className="text-xs text-emerald-400 font-mono font-bold">Step 4 of 5 (Pilot Active)</span>
          </div>

          <div className="grid grid-cols-5 gap-2 text-center text-[10px] font-semibold">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              ✓ {t.step1}
            </div>
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              ✓ {t.step2}
            </div>
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              ✓ {t.step3}
            </div>
            <div className="p-2 rounded-xl bg-blue-600 text-white shadow-md animate-pulse">
              ⚡ {t.step4}
            </div>
            <div className="p-2 rounded-xl bg-slate-800 text-slate-500 border border-slate-700">
              {t.step5}
            </div>
          </div>
        </div>
      </div>

      {/* Voice Problem Report Modal */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border-2 border-blue-500/40 p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-blue-500/20 text-blue-400">
                  <Mic className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{t.voiceReportTitle}</h3>
                  <p className="text-xs text-slate-400">{t.voiceReportHint}</p>
                </div>
              </div>

              <button
                onClick={() => setIsReportModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSendReport} className="space-y-4">
              {/* Big Record Voice Button */}
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-3">
                <button
                  type="button"
                  onClick={handleVoiceRecord}
                  className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center transition-all shadow-xl ${
                    isRecording 
                      ? 'bg-rose-600 text-white animate-ping' 
                      : voiceRecorded 
                        ? 'bg-emerald-600 text-white' 
                        : 'bg-blue-600 hover:bg-blue-500 text-white'
                  }`}
                >
                  <Mic className="w-8 h-8" />
                </button>

                <div>
                  <p className="text-xs font-bold text-slate-200">
                    {isRecording ? 'Listening in Tamil/English...' : voiceRecorded ? '✓ Voice Recorded Successfully' : 'Tap to Record Voice Note'}
                  </p>
                  {voiceRecorded && (
                    <p className="text-[11px] text-emerald-400 mt-1 max-w-xs mx-auto">
                      {t.recordedVoice}
                    </p>
                  )}
                </div>
              </div>

              {/* Photo upload mock */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <UploadCloud className="w-4 h-4 text-blue-400" />
                  <span>{voiceRecorded ? t.photoAttached : 'Attach village photo (Optional)'}</span>
                </div>
                <span className="text-[10px] text-blue-400 font-semibold cursor-pointer">
                  {voiceRecorded ? '✓ Attached' : 'Take Photo'}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsReportModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={!voiceRecorded}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-40 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.submitReport}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
