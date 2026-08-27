'use client';

import React, { useState } from 'react';
import { useUserStore } from '@/store/user-store';
import { DEMO_USERS } from '@/data/users';
import { UserRole } from '@/types';
import { 
  Users, 
  ChevronDown, 
  Check, 
  GraduationCap, 
  Building2, 
  Award, 
  ShieldCheck, 
  UserCheck 
} from 'lucide-react';

const ROLE_BADGE_CONFIG: Record<UserRole, { label: string; color: string; icon: React.ElementType }> = {
  CITIZEN: { label: 'Citizen / Community', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20', icon: Users },
  STUDENT: { label: 'Student Engineer', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20', icon: GraduationCap },
  UNIVERSITY_COORDINATOR: { label: 'University Dean', color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20', icon: Award },
  INDUSTRY_PARTNER: { label: 'Industry Partner', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20', icon: Building2 },
  MENTOR: { label: 'Domain Mentor', color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20', icon: UserCheck },
  ADMIN: { label: 'SIH Administrator', color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20', icon: ShieldCheck },
};

export function RoleSwitcher() {
  const { currentUser, setCurrentUser } = useUserStore();
  const [isOpen, setIsOpen] = useState(false);

  const roleMeta = ROLE_BADGE_CONFIG[currentUser.role] || ROLE_BADGE_CONFIG.CITIZEN;
  const RoleIcon = roleMeta.icon;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 transition-all text-left shadow-sm group"
        title="Switch Demo Persona"
      >
        <div className="relative">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/40"
          />
          <div className="absolute -bottom-1 -right-1 p-0.5 rounded-full bg-slate-900 border border-slate-700">
            <RoleIcon className="w-2.5 h-2.5 text-blue-400" />
          </div>
        </div>

        <div className="hidden sm:block">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-100">{currentUser.name}</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${roleMeta.color}`}>
              {roleMeta.label}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 truncate max-w-[140px]">{currentUser.organization}</p>
        </div>

        <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-200 transition-transform duration-200" />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)} 
          />
          <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-slate-700 shadow-2xl p-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="px-3 py-2 border-b border-slate-800 mb-2">
              <p className="text-xs font-semibold text-slate-200">Test Multi-Stakeholder Personas</p>
              <p className="text-[11px] text-slate-400">SIH 2026 Role-based perspective demo</p>
            </div>

            <div className="space-y-1 max-h-[380px] overflow-y-auto">
              {DEMO_USERS.map((user) => {
                const userRoleMeta = ROLE_BADGE_CONFIG[user.role];
                const isSelected = currentUser.id === user.id;

                return (
                  <button
                    key={user.id}
                    onClick={() => {
                      setCurrentUser(user);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition-all ${
                      isSelected 
                        ? 'bg-blue-600/15 border border-blue-500/30' 
                        : 'hover:bg-slate-800/80 border border-transparent'
                    }`}
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-9 h-9 rounded-full object-cover shrink-0 mt-0.5"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold text-slate-100 truncate">{user.name}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />}
                      </div>
                      <span className={`inline-block text-[9px] px-1.5 py-0.2 rounded border my-0.5 ${userRoleMeta.color}`}>
                        {userRoleMeta.label}
                      </span>
                      <p className="text-[11px] text-slate-400 truncate">{user.bio}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
