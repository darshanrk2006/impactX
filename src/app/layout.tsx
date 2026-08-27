'use client';

import React, { useState } from 'react';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { RoleBanner } from '@/components/layout/RoleBanner';
import { Toaster } from 'sonner';
import { usePathname } from 'next/navigation';
import { useUserStore } from '@/store/user-store';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { isLoggedIn } = useUserStore();

  const isLoginPage = pathname === '/login' || (!isLoggedIn && pathname === '/');

  return (
    <html lang="en" className="dark h-full antialiased">
      <head>
        <title>PROBLEM2PROJECT | From Real-World Problems to Verified Impact</title>
        <meta 
          name="description" 
          content="Smart India Hackathon 2026 AI-Powered Problem-to-Impact ecosystem to crowdsource societal challenges and facilitate collaborative solving through universities and industry." 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white">
        <Toaster position="top-right" richColors theme="dark" />
        
        {isLoginPage ? (
          /* ================================================================= */
          /* PURE CLEAN FULLSCREEN LOGIN VIEW (NO NAVBAR, NO SIDEBAR, NO FOOTER) */
          /* ================================================================= */
          <main className="min-h-screen flex items-center justify-center bg-slate-950 p-3 sm:p-6 lg:p-8">
            <div className="w-full max-w-6xl mx-auto">
              {children}
            </div>
          </main>
        ) : (
          /* ================================================================= */
          /* AUTHENTICATED DASHBOARD SHELL (NAVBAR + SIDEBAR + ROLE BANNER)   */
          /* ================================================================= */
          <>
            {/* Top Sticky Navbar */}
            <Navbar 
              onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
              isSidebarOpen={isSidebarOpen}
            />

            <div className="flex flex-1">
              {/* Collapsible Left Sidebar */}
              <Sidebar 
                isOpen={isSidebarOpen} 
                onClose={() => setIsSidebarOpen(false)} 
              />

              {/* Main Content Area with sidebar offset on desktop */}
              <main className="flex-1 lg:pl-64 flex flex-col min-w-0">
                {/* Dynamic Contextual Persona Banner - Perfectly Aligned inside Main */}
                <RoleBanner />

                <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
                  {children}
                </div>

                {/* Platform Footer */}
                <footer className="border-t border-slate-900 bg-slate-950 px-6 py-5 text-center text-xs text-slate-500">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto">
                    <p>
                      <span className="text-slate-300 font-semibold">PROBLEM2PROJECT</span> — Smart India Hackathon 2026 Prototype (Problem ID: 26043)
                    </p>
                    <p className="font-mono text-[11px] text-slate-600">
                      Built for MoE Innovation Cell • Rec.edu.in • Anna University • IIT Madras • AquaTech
                    </p>
                  </div>
                </footer>
              </main>
            </div>
          </>
        )}
      </body>
    </html>
  );
}
