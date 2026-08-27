'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUserStore } from '@/store/user-store';
import { 
  LayoutDashboard, 
  Flame, 
  MessageSquareCode, 
  Dna, 
  Network, 
  UsersRound, 
  FolderKanban, 
  Activity, 
  LifeBuoy, 
  ArchiveRestore, 
  Stamp, 
  Building, 
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  MessageSquare,
  FileCheck2,
  ExternalLink,
  LogIn,
  Layers
} from 'lucide-react';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
  group?: string;
}

const CITIZEN_NAV_ITEMS: NavItem[] = [
  {
    label: 'My Village Portal',
    href: '/citizen-dashboard',
    icon: Users,
    badge: 'Live',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    group: 'VILLAGE SERVICES'
  },
  {
    label: 'Publish Issue (Voice / AI)',
    href: '/problem-interview',
    icon: MessageSquareCode,
    badge: 'Tamil / Audio',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    group: 'VILLAGE SERVICES'
  },
  {
    label: 'Track My Issues & Status',
    href: '/my-issues',
    icon: FileCheck2,
    badge: '5-Stage Live',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    group: 'VILLAGE SERVICES'
  },
  {
    label: 'Raise Query / Helpdesk',
    href: '/raise-query',
    icon: MessageSquare,
    badge: 'Direct Link',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    group: 'COMMUNICATION'
  },
  {
    label: 'Verified Impact Passports',
    href: '/impact-passports',
    icon: Stamp,
    badge: '89% Verified',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    group: 'COMMUNICATION'
  }
];

const ADMIN_NAV_ITEMS: NavItem[] = [
  { 
    label: 'Rural Village Portal', 
    href: '/citizen-dashboard', 
    icon: Users,
    badge: 'Voice & Tamil',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    group: 'CORE INTELLIGENCE'
  },
  { 
    label: 'Command Dashboard', 
    href: '/dashboard', 
    icon: LayoutDashboard,
    group: 'CORE INTELLIGENCE'
  },
  { 
    label: 'Problem Marketplace', 
    href: '/challenges', 
    icon: Flame, 
    badge: '47',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20'
  },
  { 
    label: 'AI Problem Interview', 
    href: '/problem-interview', 
    icon: MessageSquareCode,
    badge: 'AI Core',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
  },
  { 
    label: 'Problem DNA Engine', 
    href: '/problem-dna', 
    icon: Dna,
    badge: '88% Dossier',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20'
  },
  { 
    label: 'Solution Memory Graph', 
    href: '/solution-memory', 
    icon: Network,
    group: 'COLLABORATIVE SOLVING'
  },
  { 
    label: 'Dynamic Team Genome', 
    href: '/team-genome', 
    icon: UsersRound,
    badge: 'Gap Match',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
  },
  { 
    label: 'Active Projects', 
    href: '/projects', 
    icon: FolderKanban,
    badge: '23'
  },
  { 
    label: 'Survival Predictor', 
    href: '/survival-predictor', 
    icon: Activity,
    badge: 'Score 68',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    group: 'LIFECYCLE & IMPACT'
  },
  { 
    label: 'AI Intervention Center', 
    href: '/intervention-center', 
    icon: LifeBuoy,
    badge: '6 At Risk',
    badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20'
  },
  { 
    label: 'Continuity Vault', 
    href: '/continuity-vault', 
    icon: ArchiveRestore,
    badge: '3 Orphans',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
  },
  { 
    label: 'Impact Passports', 
    href: '/impact-passports', 
    icon: Stamp,
    badge: '89% Verified',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
  },
  { 
    label: 'University & Industry', 
    href: '/partners', 
    icon: Building,
    group: 'ECOSYSTEM & GOVERNANCE'
  },
  { 
    label: 'SIH Admin Oversight', 
    href: '/admin', 
    icon: ShieldAlert,
    badge: 'Admin',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30'
  }
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { currentUser } = useUserStore();

  const isCitizen = currentUser.role === 'CITIZEN';
  const navItems = isCitizen ? CITIZEN_NAV_ITEMS : ADMIN_NAV_ITEMS;

  const groups = isCitizen 
    ? ['VILLAGE SERVICES', 'COMMUNICATION']
    : ['CORE INTELLIGENCE', 'COLLABORATIVE SOLVING', 'LIFECYCLE & IMPACT', 'ECOSYSTEM & GOVERNANCE'];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed top-16 bottom-0 left-0 z-40 w-64 border-r border-slate-800/80 bg-slate-950/90 backdrop-blur-2xl flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* User Role Indicator Banner */}
        <div className="h-11 px-4 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isCitizen ? 'bg-emerald-400' : 'bg-blue-400'} animate-pulse`} />
            <span className="text-[11px] font-bold text-slate-300">
              {isCitizen ? '🌾 Citizen Portal' : '🛡️ Admin / University View'}
            </span>
          </div>
          <Link
            href="/login"
            className="text-[10px] text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
          >
            <span>Switch</span>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {groups.map((groupTitle) => {
            return (
              <div key={groupTitle} className="space-y-1">
                <p className="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  {groupTitle}
                </p>

                <div className="space-y-0.5 pt-1">
                  {navItems.map((item) => {
                    if (item.group && item.group !== groupTitle) return null;
                    if (!item.group && groupTitle !== 'CORE INTELLIGENCE') return null;

                    const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                          isActive
                            ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                            isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'
                          }`} />
                          <span className="truncate">{item.label}</span>
                        </div>

                        {item.badge && (
                          <span className={`text-[9px] px-1.5 py-0.2 rounded-md font-mono border shrink-0 ${
                            item.badgeColor || 'bg-slate-800 text-slate-300 border-slate-700'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Fast Login / Switch Card */}
        <div className="p-3 border-t border-slate-900 bg-slate-950">
          <Link
            href="/login"
            className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 flex items-center justify-between transition-colors group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 shadow-inner ${
                isCitizen 
                  ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' 
                  : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              }`}>
                {isCitizen ? <ShieldCheck className="w-4 h-4" /> : <Users className="w-4 h-4" />}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-200 group-hover:text-blue-400 transition-colors truncate">
                  {isCitizen ? 'Admin / Evaluator Login' : 'Citizen Mobile Login'}
                </p>
                <p className="text-[10px] text-slate-500 truncate">Tap to switch view</p>
              </div>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 shrink-0" />
          </Link>
        </div>
      </aside>
    </>
  );
}
