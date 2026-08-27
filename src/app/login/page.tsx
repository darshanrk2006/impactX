'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/store/user-store';
import { 
  Users, 
  ShieldCheck, 
  PhoneCall, 
  Lock, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  Droplets, 
  Layers,
  MessageSquare,
  RefreshCw,
  KeyRound,
  Check,
  Building2,
  AlertCircle,
  Eye,
  EyeOff,
  Dna,
  Network,
  Activity,
  Award,
  Radio,
  Quote,
  Flame,
  Globe2,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const { loginAsCitizen, loginAsAdmin, switchUserById } = useUserStore();

  const [activeTab, setActiveTab] = useState<'CITIZEN' | 'ADMIN'>('CITIZEN');
  const [lang, setLang] = useState<'ta' | 'en' | 'hi'>('ta');
  
  // Citizen state
  const [phone, setPhone] = useState('9841287654');
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['2', '6', '0', '4']);
  const [timer, setTimer] = useState(30);
  const [smsNotification, setSmsNotification] = useState<string | null>(null);

  // Admin state
  const [adminEmail, setAdminEmail] = useState('admin@sih2026.gov.in');
  const [adminPass, setAdminPass] = useState('SIH2026@NationalNode');
  const [showPassword, setShowPassword] = useState(false);
  const [adminRole, setAdminRole] = useState('NATIONAL_CELL');

  // Loading & Audio state
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authStepMessage, setAuthStepMessage] = useState<string | null>(null);

  const speechTexts = {
    ta: 'வணக்கம். Problem2Project கிராம சேவை மையத்திற்கு வரவேற்கிறோம். உங்கள் கைபேசி எண்ணை உள்ளிட்டு ஓடிபி குறியீடு மூலம் உங்கள் கிராம குடிநீர் நிலை மற்றும் திட்ட விவரங்களை உடனடியாக காணவும்.',
    en: 'Welcome to Problem2Project. Enter your mobile number to receive an instant verification code and access your village telemetry dashboard.',
    hi: 'Problem2Project में आपका स्वागत है। अपने गाँव का जल स्तर और समस्या निवारण डैशबोर्ड देखने के लिए अपना मोबाइल नंबर दर्ज करें।'
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (otpSent && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, timer]);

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
      const utterance = new SpeechSynthesisUtterance(speechTexts[lang]);
      utterance.rate = 0.9;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsSpeaking(false), 4000);
    }
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) return;

    setOtpSent(true);
    setTimer(30);
    setSmsNotification(`📱 SMS to +91 ${phone}: Your SIH 2026 Gram Verification OTP is 2604`);
    setTimeout(() => setSmsNotification(null), 8000);
  };

  const handleOtpChange = (index: number, val: string) => {
    if (val.length > 1) val = val[val.length - 1];
    const updated = [...otpDigits];
    updated[index] = val;
    setOtpDigits(updated);

    if (val && index < 3) {
      const nextInput = document.getElementById(`otp-box-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleCitizenAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setAuthStepMessage('Verifying credentials with Kanchipuram Gram Panchayat Node...');

    setTimeout(() => {
      setAuthStepMessage('Connecting to Village Overhead Tank LoRa Sensor Pipeline...');
      setTimeout(() => {
        loginAsCitizen('user-priya-raman');
        setAuthStepMessage('✓ Authentication Complete! Launching Village Portal...');
        setTimeout(() => {
          router.push('/citizen-dashboard');
        }, 500);
      }, 700);
    }, 700);
  };

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setAuthStepMessage('Verifying AICTE / Ministry of Education National Security Keys...');

    setTimeout(() => {
      setAuthStepMessage('Synchronizing 47 Regional Challenges and Telemetry Nodes...');
      setTimeout(() => {
        loginAsAdmin('user-admin');
        setAuthStepMessage('✓ Access Granted! Opening Command Center...');
        setTimeout(() => {
          router.push('/admin');
        }, 500);
      }, 700);
    }, 700);
  };

  const handleFastDemo = (role: 'CITIZEN' | 'ADMIN' | 'DEAN') => {
    setIsAuthenticating(true);
    if (role === 'CITIZEN') {
      setAuthStepMessage('Logging in as Priya Raman (Panchayat Council Lead)...');
      setTimeout(() => {
        loginAsCitizen('user-priya-raman');
        router.push('/citizen-dashboard');
      }, 600);
    } else if (role === 'DEAN') {
      setAuthStepMessage('Logging in as Dr. Anitha K. (Dean of Innovation, REC)...');
      setTimeout(() => {
        switchUserById('user-anitha');
        router.push('/dashboard');
      }, 600);
    } else {
      setAuthStepMessage('Logging in as National SIH Administrator Cell...');
      setTimeout(() => {
        loginAsAdmin('user-admin');
        router.push('/admin');
      }, 600);
    }
  };

  return (
    <div className="w-full flex items-center justify-center py-4">
      {/* Real-time Simulated Push SMS Notification Bar */}
      {smsNotification && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 max-w-md p-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border-2 border-emerald-400 text-white text-xs font-semibold shadow-2xl flex items-center justify-between gap-3 animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-emerald-400 font-mono block">BSNL / Jio Cellular Gateway</span>
              <p className="text-xs text-slate-100">{smsNotification}</p>
            </div>
          </div>
          <button
            onClick={() => setSmsNotification(null)}
            className="text-slate-400 hover:text-white p-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Split-Screen Container */}
      <div className="w-full max-w-6xl rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 backdrop-blur-2xl">
        
        {/* ========================================================================= */}
        {/* LEFT COLUMN: CIVIC TECH SHOWCASE & IMPACT STATS (5 Columns)               */}
        {/* ========================================================================= */}
        <div className="lg:col-span-5 bg-gradient-to-br from-blue-950/80 via-slate-950 to-indigo-950/90 p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800 relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            {/* National SIH Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold">
              <Award className="w-4 h-4 text-blue-400" />
              <span>SIH 2026 • Problem ID: 26043</span>
            </div>

            {/* Brand Logo & Tagline */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight flex items-center gap-2">
                <span>PROBLEM<span className="text-blue-500">2</span>PROJECT</span>
              </h1>
              <p className="text-xs sm:text-sm text-blue-200 mt-1 font-medium">
                From Real-World Problems to Verified Impact.
              </p>
            </div>

            {/* Value Proposition Description */}
            <p className="text-xs text-slate-300 leading-relaxed">
              India&apos;s first AI-powered Problem-to-Impact ecosystem connecting underdeveloped rural hamlets, engineering colleges, hydrology scientists, and industrial sponsors.
            </p>

            {/* 3 Live Telemetry Stats */}
            <div className="grid grid-cols-3 gap-2.5 pt-2">
              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 text-center">
                <span className="text-base font-black text-white font-mono block">47+</span>
                <span className="text-[10px] text-slate-400">Village Issues</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 text-center">
                <span className="text-base font-black text-emerald-400 font-mono block">18.4%</span>
                <span className="text-[10px] text-slate-400">Water Saved</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 text-center">
                <span className="text-base font-black text-blue-400 font-mono block">520+</span>
                <span className="text-[10px] text-slate-400">Families Linked</span>
              </div>
            </div>

            {/* Verified Panchayat Testimonial Quote */}
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-amber-400">
                <Quote className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Panchayat Ground Impact</span>
              </div>
              <p className="text-[11px] text-slate-300 italic leading-relaxed">
                &quot;For 5 years our summer water crisis was unmonitored. Through PROBLEM2PROJECT, REC student engineers deployed LoRa tank probes in 48 hours.&quot;
              </p>
              <div className="flex items-center justify-between text-[10px] pt-1 text-slate-400">
                <span className="font-bold text-slate-200">Priya Raman</span>
                <span>Kanchipuram Panchayat • Ward 4</span>
              </div>
            </div>
          </div>

          {/* Bottom Security / AI Seal */}
          <div className="relative z-10 pt-6 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5 text-emerald-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              256-Bit Cryptographic Passports
            </span>
            <span className="text-slate-500 font-mono">MoE / AICTE Node</span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: DUAL AUTHENTICATION INTERACTION (7 Columns)                 */}
        {/* ========================================================================= */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
          
          <div className="space-y-6">
            {/* Top Switcher: Rural Citizen vs Administrator */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Select User Access Role:
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Real-time OTP / Official Single Sign-on</span>
              </div>

              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-950 border border-slate-800 shadow-lg">
                <button
                  onClick={() => {
                    setActiveTab('CITIZEN');
                    setIsAuthenticating(false);
                    setAuthStepMessage(null);
                  }}
                  className={`py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    activeTab === 'CITIZEN'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/20 scale-[1.01]'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>🌾 Rural Citizen Portal</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('ADMIN');
                    setIsAuthenticating(false);
                    setAuthStepMessage(null);
                  }}
                  className={`py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    activeTab === 'ADMIN'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20 scale-[1.01]'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>🛡️ SIH Administrator</span>
                </button>
              </div>
            </div>

            {/* Authentication Progress Indicator */}
            {isAuthenticating && (
              <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-500/40 text-blue-300 text-xs font-semibold flex items-center gap-3 animate-pulse shadow-xl">
                <RefreshCw className="w-5 h-5 animate-spin text-blue-400 shrink-0" />
                <div className="space-y-0.5">
                  <span className="font-bold text-white block">{authStepMessage}</span>
                  <span className="text-[10px] text-blue-300">Synchronizing cryptographic keys with local gateway...</span>
                </div>
              </div>
            )}

            {/* ========================================================================= */}
            {/* VIEW A: RURAL CITIZEN REAL-TIME LOGIN                                     */}
            {/* ========================================================================= */}
            {activeTab === 'CITIZEN' && (
              <div className="space-y-5 animate-in fade-in">
                {/* Audio Voice Guidance & Language Toggle */}
                <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleSpeak}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      isSpeaking 
                        ? 'bg-rose-600 text-white animate-pulse' 
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                    }`}
                  >
                    {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    <span>{lang === 'ta' ? 'குரல் வழி கேட்க (Audio)' : 'Listen in Audio'}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-slate-500 mr-1">Language:</span>
                    <button
                      type="button"
                      onClick={() => setLang('ta')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        lang === 'ta' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      தமிழ்
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        lang === 'en' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('hi')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        lang === 'hi' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      हिंदी
                    </button>
                  </div>
                </div>

                {!otpSent ? (
                  /* Step 1: Phone number input */
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-slate-300 block mb-1.5">
                        {lang === 'ta' ? 'பதிவு செய்யப்பட்ட கைபேசி எண்' : 'Registered Mobile Phone Number'}
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-slate-400 flex items-center gap-1.5">
                          🇮🇳 +91
                        </span>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="98412 87654"
                          className="w-full h-12 pl-20 pr-4 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-slate-100 font-mono text-sm outline-none"
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1.5">
                        ✓ Fast SMS login without complex passwords • Instant access to water schedule & issue reports
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 hover:scale-[1.01]"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{lang === 'ta' ? 'ஓடிபி குறியீடு பெறவும் (Send SMS OTP)' : 'Send SMS Verification OTP'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                ) : (
                  /* Step 2: 4-digit OTP */
                  <form onSubmit={handleCitizenAuth} className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-bold text-slate-300">
                          {lang === 'ta' ? '4-இலக்க ஓடிபி குறியீடு உள்ளிடவும்' : 'Enter 4-Digit OTP Code'}
                        </label>
                        <span className="text-[10px] text-emerald-400 font-mono">OTP Sent to +91 {phone}</span>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        {[0, 1, 2, 3].map((idx) => (
                          <input
                            key={idx}
                            id={`otp-box-${idx}`}
                            type="text"
                            maxLength={1}
                            value={otpDigits[idx] || ''}
                            onChange={(e) => handleOtpChange(idx, e.target.value)}
                            className="w-14 h-14 rounded-2xl bg-slate-950 border-2 border-slate-800 focus:border-emerald-500 text-center font-mono text-xl font-bold text-emerald-400 outline-none transition-colors"
                          />
                        ))}
                      </div>

                      <div className="flex items-center justify-between mt-2 text-xs">
                        <span className="text-[11px] text-slate-400">
                          {timer > 0 ? `Resend OTP in ${timer}s` : 'Did not receive code?'}
                        </span>
                        <button
                          type="button"
                          disabled={timer > 0}
                          onClick={() => {
                            setTimer(30);
                            setSmsNotification('📱 SMS received: Your new OTP code is 2604');
                          }}
                          className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 disabled:opacity-40"
                        >
                          Resend SMS Code
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isAuthenticating}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 hover:scale-[1.01]"
                    >
                      <Check className="w-4 h-4" />
                      <span>{lang === 'ta' ? 'உறுதி செய்து கிராம சேவைக்குள் செல்லவும்' : 'Verify OTP & Open Village Dashboard'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}

                {/* 1-Click Fast Citizen Demo Evaluation Shortcuts */}
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    ⚡ Evaluator Fast 1-Click Demo Profiles:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleFastDemo('CITIZEN')}
                      className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-emerald-500 text-left transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <span className="text-xs font-bold text-slate-200 group-hover:text-emerald-300 block">
                          Priya Raman (Panchayat Lead)
                        </span>
                        <span className="text-[10px] text-slate-400">Kanchipuram Water Council</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        loginAsCitizen('user-priya-raman');
                        router.push('/my-issues');
                      }}
                      className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-emerald-500 text-left transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <span className="text-xs font-bold text-slate-200 group-hover:text-emerald-300 block">
                          Track 5-Stage Status
                        </span>
                        <span className="text-[10px] text-slate-400">View Active Resolution</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================================= */}
            {/* VIEW B: ADMINISTRATOR & FACULTY REAL-TIME LOGIN                           */}
            {/* ========================================================================= */}
            {activeTab === 'ADMIN' && (
              <div className="space-y-5 animate-in fade-in">
                <form onSubmit={handleAdminAuth} className="space-y-4">
                  {/* Role Domain Selector */}
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">
                      Administrative Access Level:
                    </label>
                    <select
                      value={adminRole}
                      onChange={(e) => setAdminRole(e.target.value)}
                      className="w-full h-11 px-3 text-xs rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 text-slate-200 outline-none"
                    >
                      <option value="NATIONAL_CELL">National SIH 2026 Cell • MoE / AICTE Node</option>
                      <option value="UNIVERSITY_DEAN">University Innovation Dean • Rajalakshmi Eng College</option>
                      <option value="MENTOR_IITM">Senior Domain Hydrologist • IIT Madras</option>
                      <option value="INDUSTRY_LEAD">Corporate R&D Sponsor • AquaTech Solutions</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">
                      Official Institutional Email
                    </label>
                    <input
                      type="email"
                      required
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="admin@sih2026.gov.in"
                      className="w-full h-11 px-4 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 text-slate-100 font-mono text-xs outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">
                      Security Passphrase
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={adminPass}
                        onChange={(e) => setAdminPass(e.target.value)}
                        className="w-full h-11 pl-4 pr-10 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 text-slate-100 font-mono text-xs outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isAuthenticating}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 hover:scale-[1.01]"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>Authenticate & Open Admin Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* 1-Click Evaluator Shortcuts */}
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    ⚡ Evaluator Fast 1-Click Official Logins:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleFastDemo('ADMIN')}
                      className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-blue-500 text-left transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <span className="text-xs font-bold text-slate-200 group-hover:text-blue-300 block">
                          National Admin Cell
                        </span>
                        <span className="text-[10px] text-rose-400 font-mono">SIH 2026 Oversight</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleFastDemo('DEAN')}
                      className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-blue-500 text-left transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <span className="text-xs font-bold text-slate-200 group-hover:text-blue-300 block">
                          Dr. Anitha (REC Dean)
                        </span>
                        <span className="text-[10px] text-purple-400 font-mono">University R&D Hub</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Assistance */}
          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
            <span>Toll-Free Gram Support: 1800-425-2604</span>
            <Link href="/" className="text-blue-400 hover:text-blue-300 font-medium">
              Back to Home
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
