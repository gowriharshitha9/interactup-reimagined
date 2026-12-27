import React, { useState } from 'react';
import {
  Home,
  GraduationCap,
  Mic,
  Image as ImageIcon,
  Trophy,
  Users,
  Bell,
  Award,
  Rocket,
  Brain,
  Star,
  Sun,
  Moon,
  ChevronRight,
  ChevronLeft,
  X,
  Menu,
  ArrowUpRight,
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'home-lounge', num: '01', label: 'Home Lounge', icon: Home },
  { id: 'immersion', num: '02', label: 'Immersion', icon: GraduationCap },
  { id: 'speak-booth', num: '03', label: 'Speak Booth', icon: Mic },
  { id: 'event-gallery', num: '04', label: 'Event Gallery', icon: ImageIcon },
  { id: 'streak-arena', num: '05', label: 'Streak Arena', icon: Trophy },
  { id: 'circle-matches', num: '06', label: 'Circle Matches', icon: Users },
  { id: 'announcements', num: '07', label: 'Announcements', icon: Bell },
  { id: 'national-committee', num: '08', label: 'National Core Committee', icon: Award },
  { id: 'startup-launch', num: '09', label: 'Startup Launch', icon: Rocket },
  { id: 'mind-nutrients', num: '10', label: 'Mind Nutrients', icon: Brain },
  { id: 'impact-brand', num: '11', label: 'Impact & Brand', icon: Star },
];

export default function PillNavbar({
  daylight,
  onToggleTheme,
  activeSection,
  onNavigate,
  onOpenTeamLogin,
}) {
  const [pillOpen, setPillOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSelectSection = (id) => {
    onNavigate(id);
    setDrawerOpen(false);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="fixed top-5 left-0 right-0 z-40 flex items-center justify-between px-5 sm:px-10 pointer-events-none animate-post-reveal">
        {/* Sharp Brand Mark */}
        <a
          href="#home-lounge"
          onClick={(e) => {
            e.preventDefault();
            handleSelectSection('home-lounge');
          }}
          className={`pointer-events-auto flex items-center gap-3 rounded-full border px-4 py-2 transition-colors duration-300 backdrop-blur-md ${
            daylight
              ? 'border-purple-200 bg-white/90 text-zinc-950 shadow-sm'
              : 'border-purple-500/25 bg-[#0a0812]/85 text-white shadow-[0_0_25px_rgba(147,51,234,0.18)]'
          }`}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-600 font-mono-tech text-[11px] font-bold text-white">
            IU
          </span>
          <span className="font-display text-sm tracking-tight uppercase">
            INTERACTUP
          </span>
        </a>

        {/* Tactile Morphing Pill */}
        <div className="pointer-events-auto flex items-center">
          <div
            className={`flex items-center rounded-full border transition-all duration-400 backdrop-blur-md ${
              daylight
                ? 'border-purple-200 bg-white/95 text-zinc-900 shadow-sm'
                : 'border-purple-500/25 bg-[#110d1d]/90 text-zinc-100 shadow-[0_8px_28px_rgba(0,0,0,0.5)]'
            } ${pillOpen ? 'px-2 py-1.5 gap-1' : 'p-1.5'}`}
          >
            {!pillOpen ? (
              <button
                onClick={() => setPillOpen(true)}
                aria-label="Open Navigation Pill"
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                  daylight ? 'hover:bg-purple-100' : 'hover:bg-purple-500/20'
                }`}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <>
                <button
                  onClick={() => setDrawerOpen(true)}
                  title="All Sections"
                  className="flex h-9 items-center gap-1.5 rounded-full bg-purple-600 px-3.5 font-mono-tech text-[11px] font-bold text-white uppercase cursor-pointer hover:bg-purple-500"
                >
                  <Menu className="h-3.5 w-3.5" />
                  <span>Index</span>
                </button>

                {NAV_ITEMS.slice(0, 4).map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setDrawerOpen(true)}
                      title={item.label}
                      className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-purple-600 text-white'
                          : daylight
                          ? 'hover:bg-purple-100'
                          : 'hover:bg-purple-500/20'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  );
                })}

                <button
                  onClick={() => setPillOpen(false)}
                  aria-label="Collapse Navigation Pill"
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                    daylight ? 'hover:bg-purple-100' : 'hover:bg-purple-500/20'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Full Labeled Editorial Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs">
          <div className="flex-1" onClick={() => setDrawerOpen(false)} />

          <aside
            className={`relative flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto border-l p-6 sm:p-8 ${
              daylight
                ? 'border-purple-200 bg-[#faf8ff] text-zinc-950'
                : 'border-purple-500/20 bg-[#090710] text-white'
            }`}
          >
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-current/10 pb-4">
                <span className="font-mono-tech text-xs tracking-[0.2em] uppercase opacity-60">
                  DIRECTORY // 11 MODULES
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-full border border-current/15 p-2 hover:bg-purple-600 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="divide-y divide-current/10">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectSection(item.id)}
                      className={`group flex w-full items-center justify-between py-3 text-left transition-colors cursor-pointer ${
                        isActive ? 'text-purple-500' : 'hover:opacity-100 opacity-80'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="font-mono-tech text-[11px] opacity-50">
                          {item.num}
                        </span>
                        <Icon className="h-4 w-4 shrink-0" />
                        <span
                          className={`text-xs font-extrabold tracking-[0.12em] uppercase ${
                            isActive
                              ? 'underline decoration-purple-500 decoration-2 underline-offset-4'
                              : ''
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="mt-8 space-y-2.5 pt-4 border-t border-current/10">
              <button
                onClick={onToggleTheme}
                className={`flex w-full items-center justify-between rounded-full border px-5 py-3 font-mono-tech text-xs font-bold uppercase transition-colors cursor-pointer ${
                  daylight
                    ? 'border-purple-200 bg-white text-zinc-950 hover:bg-purple-50'
                    : 'border-purple-500/25 bg-[#130f22] text-zinc-100 hover:bg-purple-950/60'
                }`}
              >
                <span>{daylight ? 'Midnight Purple Mode' : 'Daylight Mode'}</span>
                {daylight ? (
                  <Moon className="h-4 w-4 text-purple-600" />
                ) : (
                  <Sun className="h-4 w-4 text-purple-400" />
                )}
              </button>

              <button
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenTeamLogin();
                }}
                className="flex w-full items-center justify-between rounded-full bg-purple-600 px-5 py-3 font-mono-tech text-xs font-bold text-white uppercase hover:bg-purple-500 transition-all cursor-pointer"
              >
                <span>Team Login</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}