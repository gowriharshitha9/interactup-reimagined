import React, { useState } from 'react';
import EntryGate from './components/EntryGate';
import PillNavbar from './components/PillNavbar';
import HeroSection from './components/HeroSection';
import ImmersionArena from './components/ImmersionArena';
import EcosystemBubbles from './components/EcosystemBubbles';
import LiveProjectsSection from './components/LiveProjectsSection';
import InitiativesEcosystem from './components/InitiativesEcosystem';
import CampusPartnerships from './components/CampusPartnerships';
import PublicSpeakingFaq from './components/PublicSpeakingFaq';
import StreakArena from './components/StreakArena';
import StartupLaunchpad from './components/StartupLaunchpad';
import CircleMatchmaker from './components/CircleMatchmaker';
import {
  SpeakBoothSection,
  EventGallerySection,
  AnnouncementsSection,
  MindNutrientsSection,
  ImpactBrandModal,
} from './components/NavbarViews';
import NationalCommitteeSection from './components/NationalCommitteeSection';
import { X, ShieldCheck } from 'lucide-react';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [daylight, setDaylight] = useState(true);
  const [activeSection, setActiveSection] = useState('home-lounge');
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [impactModalOpen, setImpactModalOpen] = useState(false);
  const [showStreakArena, setShowStreakArena] = useState(false);
  const [showStartupLaunch, setShowStartupLaunch] = useState(false);

  const toggleTheme = () => setDaylight((prev) => !prev);

  const scrollToId = (id) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleOpenStreakArena = () => {
    setShowStreakArena(true);
    setActiveSection('streak-arena');
    scrollToId('streak-arena');
  };

  const handleOpenStartupLaunch = () => {
    setShowStartupLaunch(true);
    setActiveSection('startup-launch');
    scrollToId('startup-launch');
  };

  const handleNavigate = (id) => {
    if (id === 'impact-brand') {
      setImpactModalOpen(true);
      return;
    }
    if (id === 'streak-arena') {
      handleOpenStreakArena();
      return;
    }
    if (id === 'startup-launch') {
      handleOpenStartupLaunch();
      return;
    }
    setActiveSection(id);
    scrollToId(id);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        daylight ? 'bg-[#faf8ff] text-zinc-950' : 'bg-[#06050a] text-white'
      }`}
    >
      {/* === STEP 1: WHITE & PURPLE 4-BAR EQUALIZER OPENING === */}
      {!entered && <EntryGate onEnter={() => setEntered(true)} />}

      {/* === STEP 2: EXISTING PILL NAVBAR + FULL DIRECTORY === */}
      {entered && (
        <PillNavbar
          daylight={daylight}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenTeamLogin={() => setTeamModalOpen(true)}
        />
      )}

      {/* === MAIN PAGE SECTIONS === */}
      {entered && (
        <main>
          <HeroSection
            daylight={daylight}
            onToggleTheme={toggleTheme}
            onExploreClick={() => scrollToId('immersion')}
          />
          <ImmersionArena daylight={daylight} />
          <SpeakBoothSection daylight={daylight} />
          <EventGallerySection daylight={daylight} />
          <EcosystemBubbles daylight={daylight} />
          <LiveProjectsSection daylight={daylight} />
          <InitiativesEcosystem daylight={daylight} />
          <CampusPartnerships daylight={daylight} />
          <PublicSpeakingFaq daylight={daylight} />

          {/* Hidden until clicked from your PillNavbar or Footer */}
          {showStreakArena && <StreakArena daylight={daylight} />}
          {showStartupLaunch && <StartupLaunchpad daylight={daylight} />}

          <CircleMatchmaker daylight={daylight} />
          <AnnouncementsSection daylight={daylight} />
          <MindNutrientsSection daylight={daylight} />
          <NationalCommitteeSection
            daylight={daylight}
            onOpenStreakArena={handleOpenStreakArena}
          />
        </main>
      )}

      {/* === IMPACT & BRAND MODAL (ITEM 11 IN PILL NAVBAR) === */}
      <ImpactBrandModal
        open={impactModalOpen}
        onClose={() => setImpactModalOpen(false)}
        daylight={daylight}
      />

      {/* === TEAM LOGIN MODAL === */}
      {teamModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs">
          <div
            className={`relative w-full max-w-md rounded-none border p-7 ${
              daylight
                ? 'border-purple-200 bg-[#faf8ff] text-zinc-950'
                : 'border-purple-500/30 bg-[#0e0b18] text-white'
            }`}
          >
            <button
              onClick={() => setTeamModalOpen(false)}
              className="absolute top-5 right-5 rounded-none border border-current/15 p-1.5 hover:bg-purple-600 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 font-mono-tech text-xs font-bold uppercase text-purple-400">
              <ShieldCheck className="h-4 w-4" />
              <span>CORE &amp; CHAPTER ACCESS</span>
            </div>
            <h3 className="mt-2 font-display text-2xl uppercase">
              Team Login
            </h3>
            <p className="mt-1 text-xs opacity-70">
              Authenticate with your National Core Committee or Campus Lead credentials.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setTeamModalOpen(false);
              }}
              className="mt-6 space-y-3.5"
            >
              <input
                type="email"
                required
                placeholder="lead@interactup.in"
                className={`w-full rounded-none border px-4 py-3 font-mono-tech text-xs outline-none ${
                  daylight
                    ? 'border-purple-200 bg-white focus:border-purple-600'
                    : 'border-purple-500/25 bg-[#161126] focus:border-purple-400'
                }`}
              />
              <input
                type="password"
                required
                placeholder="PASSKEY"
                className={`w-full rounded-none border px-4 py-3 font-mono-tech text-xs outline-none ${
                  daylight
                    ? 'border-purple-200 bg-white focus:border-purple-600'
                    : 'border-purple-500/25 bg-[#161126] focus:border-purple-400'
                }`}
              />
              <button
                type="submit"
                className="w-full rounded-none bg-purple-600 py-3.5 font-mono-tech text-xs font-bold tracking-widest text-white uppercase hover:bg-purple-500 transition-all cursor-pointer"
              >
                Authenticate →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}